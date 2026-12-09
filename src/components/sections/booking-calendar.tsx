"use client";

import { useEffect, useId, useRef } from "react";
import { createBookingConfirmationTracker } from "@/lib/funnel-analytics";

type CalApi = {
  (...args: unknown[]): void;
  loaded?: boolean;
  ns: Record<string, CalApi>;
  q: unknown[];
};

declare global {
  interface Window {
    Cal?: CalApi;
  }
}

function initializeCal() {
  if (!window.Cal) {
    (function (C: Window, embedUrl: string, initCommand: string) {
      const push = (target: CalApi, args: unknown) => {
        target.q.push(args);
      };
      const bootstrap = ((...args: unknown[]) => {
        const cal = C.Cal!;

        if (!cal.loaded) {
          cal.ns = {};
          cal.q = cal.q || [];
          const script = C.document.createElement("script");
          script.src = embedUrl;
          C.document.head.appendChild(script);
          cal.loaded = true;
        }

        if (args[0] === initCommand) {
          const namespace = args[1] as string | undefined;
          const namespacedApi = ((...nsArgs: unknown[]) => {
            push(namespacedApi, nsArgs);
          }) as CalApi;
          namespacedApi.q = [];

          if (typeof namespace === "string") {
            cal.ns[namespace] = cal.ns[namespace] || namespacedApi;
            push(cal.ns[namespace], args);
            push(cal, ["initNamespace", namespace]);
          } else {
            push(cal, args);
          }
          return;
        }

        push(cal, args);
      }) as CalApi;
      bootstrap.q = [];
      bootstrap.ns = {};
      C.Cal = bootstrap;
    })(window, "https://app.cal.com/embed/embed.js", "init");
  }

  return window.Cal!;
}

export function BookingCalendar({ bookingUrl, name, email }: { bookingUrl: string; name?: string; email?: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const namespace = `ribuzz-${useId().replace(/[^a-zA-Z0-9-]/g, "")}`;
  const calLink = new URL(bookingUrl).pathname.replace(/^\/+/, "");

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const cal = initializeCal();
    cal("init", namespace, { origin: "https://cal.com" });
    const calendar = cal.ns[namespace];
    if (!calendar) return;

    const resize = {
      action: "__dimensionChanged",
      callback: (event: CustomEvent<{ data?: { iframeHeight?: number } }>) => {
        const height = event.detail?.data?.iframeHeight;
        if (height && Number.isFinite(height)) container.style.height = `${Math.max(height, 480)}px`;
      },
    };
    const confirmation = { action: "bookingSuccessfulV2", callback: createBookingConfirmationTracker() };
    calendar("on", resize);
    calendar("on", confirmation);
    calendar("inline", {
      elementOrSelector: container,
      calLink,
      config: { layout: "month_view", ...(name ? { name } : {}), ...(email ? { email } : {}) },
    });

    return () => {
      calendar("off", resize);
      calendar("off", confirmation);
      container.replaceChildren();
    };
  }, [calLink, namespace, name, email]);

  return <div ref={containerRef} className="mt-5 h-[760px] min-w-0 w-full overflow-hidden rounded-2xl bg-white" aria-label="Calendario de RiBuzz" />;
}
