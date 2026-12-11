import rawProspects from "@/data/eva-prospects.json";

type ProspectSource = { name: string; website?: string; instagram?: string };
type Attributes = Record<string, string>;
const prospects = rawProspects as unknown as ProspectSource[];

function slugify(value: string) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}
function attributes(tag: string): Attributes {
  const result: Attributes = {};
  const pattern = /([^\s=]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/g;
  for (const match of tag.matchAll(pattern)) result[match[1].toLowerCase()] = match[2] ?? match[3] ?? match[4] ?? "";
  return result;
}
function absoluteHttpUrl(value: string | undefined, base: string) {
  if (!value) return undefined;
  try { const url = new URL(value, base); return url.protocol === "https:" || url.protocol === "http:" ? url.href : undefined; }
  catch { return undefined; }
}
function readIdentity(html: string, sourceUrl: string) {
  const meta = [...html.matchAll(/<meta\b[^>]*>/gi)].map(([tag]) => attributes(tag));
  const links = [...html.matchAll(/<link\b[^>]*>/gi)].map(([tag]) => attributes(tag));
  const images = [...html.matchAll(/<img\b[^>]*>/gi)].map(([tag]) => attributes(tag));
  const metaContent = (...keys: string[]) => {
    for (const key of keys) {
      const found = meta.find((item) => [item.property, item.name, item.itemprop].some((value) => value?.toLowerCase() === key))?.content;
      if (found) return found;
    }
    return undefined;
  };
  const ogImage = absoluteHttpUrl(metaContent("og:image:secure_url", "og:image", "twitter:image", "twitter:image:src"), sourceUrl);
  const isInstagramSource = /(^|\.)instagram\.com$/i.test(new URL(sourceUrl).hostname);
  const heroImage = isInstagramSource ? undefined : ogImage;
  const explicitLogo = metaContent("og:logo", "logo");
  const logoLink = links.find((item) => /(?:logo|apple-touch-icon)/i.test(item.rel ?? ""))?.href;
  const logoImage = images.find((item) => /(?:logo|wordmark|brand-mark|brandmark|isotipo|logotipo)/i.test([item.src, item.alt, item.title, item.class, item.id].join(" ")));
  const logoCandidate = absoluteHttpUrl(explicitLogo, sourceUrl)
    ?? absoluteHttpUrl(logoImage?.src ?? logoImage?.["data-src"] ?? logoImage?.["data-lazy-src"], sourceUrl)
    ?? absoluteHttpUrl(logoLink, sourceUrl)
    ?? absoluteHttpUrl(links.find((item) => /\bicon\b/i.test(item.rel ?? ""))?.href, sourceUrl)
    ?? (isInstagramSource ? ogImage : undefined);
  const title = metaContent("og:site_name", "og:title") ?? html.match(/<title[^>]*>([\s\S]*?)<[/]title>/i)?.[1]?.replace(/<[^>]+>/g, "").trim();
  const description = metaContent("og:description", "description", "twitter:description")?.replace(/\s+/g, " ").trim().slice(0, 320);
  const candidates = images.map((item) => {
    const srcset = item.srcset ?? item["data-srcset"] ?? "";
    const firstSrcset = srcset.split(",")[0]?.trim().split(/\s+/)[0];
    const url = absoluteHttpUrl(item.src ?? item["data-src"] ?? item["data-lazy-src"] ?? item["data-original"] ?? firstSrcset, sourceUrl);
    const label = (item.alt ?? item.title ?? "").replace(/\s+/g, " ").trim();
    const signature = [url ?? "", label, item.class ?? "", item.id ?? ""].join(" ").toLowerCase();
    return { url, alt: label, width: Number(item.width ?? 0), signature };
  }).filter((item) => item.url && !/(logo|icon|avatar|sprite|pixel|tracking|placeholder|badge|payment|no-image|no_image|noimage)/i.test(item.signature) && !/\.svg(?:[?#]|$)/i.test(item.url));
  const galleryImages: { url: string; alt: string }[] = [];
  for (const item of candidates) {
    if (item.url === heroImage || item.url === logoCandidate || galleryImages.some((image) => image.url === item.url)) continue;
    if (item.width > 0 && item.width < 180) continue;
    galleryImages.push({ url: item.url!, alt: item.alt.slice(0, 100) });
    if (galleryImages.length === 14) break;
  }
  const products: { url: string; name: string; href: string; price?: string }[] = [];
  for (const match of html.matchAll(/<a\b[^>]*>[\s\S]*?<\/a>/gi)) {
    const anchor = match[0];
    const openingTag = anchor.slice(0, anchor.indexOf(">") + 1);
    const anchorAttrs = attributes(openingTag);
    const href = absoluteHttpUrl(anchorAttrs.href, sourceUrl);
    if (!href || !/\/(?:products?|product)\//i.test(new URL(href).pathname)) continue;
    const imageTag = anchor.match(/<img\b[^>]*>/i)?.[0];
    if (!imageTag) continue;
    const imageAttrs = attributes(imageTag);
    const imageSrcset = imageAttrs.srcset ?? imageAttrs["data-srcset"] ?? "";
    const firstImageSrcset = imageSrcset.split(",")[0]?.trim().split(/\s+/)[0];
    const imageUrl = absoluteHttpUrl(imageAttrs.src ?? imageAttrs["data-src"] ?? imageAttrs["data-lazy-src"] ?? imageAttrs["data-original"] ?? firstImageSrcset, sourceUrl);
    if (!imageUrl || /(?:logo|icon|placeholder|sprite)/i.test([imageUrl, imageAttrs.alt, imageAttrs.class].join(" "))) continue;
    const text = anchor.replace(/<script[^>]*>[\s\S]*?<\/script>/gi, " ").replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/&#39;|&apos;/g, "'").replace(/&quot;/g, '"').replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();
    const name = (imageAttrs.alt || imageAttrs.title || text).replace(/\s+/g, " ").trim().slice(0, 90);
    if (!name || products.some((product) => product.href === href)) continue;
    const price = text.match(/(?:COP\s*)?\$\s?[\d.,]+/)?.[0]?.replace(/\s+/g, " ");
    products.push({ url: imageUrl, name, href, ...(price ? { price } : {}) });
    if (products.length === 12) break;
  }
  return { heroImage, logoImage: logoCandidate, galleryImages, products, title: title?.slice(0, 120), description, sourceUrl };
}
async function fetchIdentity(source: string) {
  let url: URL;
  try { url = new URL(source); } catch { return null; }
  if (url.protocol !== "https:") return null;
  try {
    const response = await fetch(url, {
      headers: { accept: "text/html,application/xhtml+xml", "user-agent": "Mozilla/5.0 (compatible; RiBuzzBrandPreview/1.0)" },
      redirect: "follow",
      signal: AbortSignal.timeout(4500),
    });
    if (!response.ok || !response.headers.get("content-type")?.includes("text/html")) return null;
    const html = (await response.text()).slice(0, 1_500_000);
    const result = readIdentity(html, response.url || url.href);
    return result.heroImage || result.logoImage || result.description || result.galleryImages.length ? result : null;
  } catch { return null; }
}
export async function GET(request: Request) {
  const slug = new URL(request.url).searchParams.get("slug");
  if (!slug) return Response.json({ message: "Falta el slug de la marca." }, { status: 400 });
  const brand = prospects.find((item) => slugify(item.name) === slug);
  if (!brand) return Response.json({ message: "Marca no encontrada." }, { status: 404 });
  const sources = [brand.website, brand.instagram].filter((source): source is string => Boolean(source));
  const sourceResults = await Promise.all(sources.map(async (source) => ({ source, identity: await fetchIdentity(source) })));
  const websiteIdentity = sourceResults.find((result) => result.source === brand.website)?.identity;
  const instagramIdentity = sourceResults.find((result) => result.source === brand.instagram)?.identity;
  const galleryImages = [...(websiteIdentity?.galleryImages ?? []), ...(instagramIdentity?.galleryImages ?? [])]
    .filter((image, index, list) => list.findIndex((candidate) => candidate.url === image.url) === index)
    .slice(0, 14);
  const identity = websiteIdentity || instagramIdentity ? {
    heroImage: websiteIdentity?.heroImage ?? instagramIdentity?.heroImage,
    logoImage: websiteIdentity?.logoImage ?? instagramIdentity?.logoImage,
    galleryImages,
    products: websiteIdentity?.products?.length ? websiteIdentity.products : instagramIdentity?.products ?? [],
    title: websiteIdentity?.title ?? instagramIdentity?.title,
    description: websiteIdentity?.description ?? instagramIdentity?.description,
    sourceUrl: websiteIdentity?.sourceUrl ?? instagramIdentity?.sourceUrl,
  } : null;
  return Response.json(identity ?? {}, { headers: { "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=604800" } });
}
