import { z } from "zod";

const birthdaySchema = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, "La fecha debe tener formato YYYY-MM-DD.")
  .refine((value) => {
    const birthdayTime = Date.parse(`${value}T00:00:00Z`);
    return !Number.isNaN(birthdayTime) && new Date(birthdayTime).toISOString().slice(0, 10) === value && birthdayTime <= Date.now();
  }, "Selecciona una fecha válida que no sea futura.");

export const giftLeadSchema = z
  .object({
    brand: z.enum(["nunaamautta", "biondaymora"]),
    name: z.string().trim().min(2).max(100),
    email: z.preprocess((value) => value === "" ? undefined : value, z.string().trim().email().max(160).toLowerCase().optional()),
    phone: z
      .string()
      .trim()
      .min(7)
      .max(30)
      .refine((value) => {
        const digits = value.replace(/\D/g, "");

        return digits.length >= 7 && digits.length <= 15;
      }, "Ingresa un celular valido."),
    birthday: z.preprocess(
      (value) => (value === "" ? undefined : value),
      birthdaySchema.optional(),
    ),
    sourcePath: z.string().trim().max(200).optional(),
    productInterest: z.string().trim().max(300).optional(),
    purchaseStatus: z.enum(["purchased", "interested"]),
    consent: z.boolean().optional(),
    whatsappConsent: z.boolean().optional(),
    shoeSize: z.preprocess((value) => value === "" ? undefined : value, z.enum(["34","35","36","37","38","39","40","41","42"]).optional()),
  })
  .superRefine((value, ctx) => {
    if (value.brand === "nunaamautta" && !value.email) {
      ctx.addIssue({ code: "custom", path: ["email"], message: "Ingresa tu correo." });
    }
    if (value.brand === "nunaamautta" && !value.birthday) {
      ctx.addIssue({ code: "custom", path: ["birthday"], message: "Selecciona tu cumpleaños." });
    }
    if (value.brand === "biondaymora" && !/^573\d{9}$/.test(value.phone.replace(/\D/g, "").replace(/^3(?=\d{9}$)/, "573"))) {
      ctx.addIssue({ code: "custom", path: ["phone"], message: "Ingresa un celular colombiano válido." });
    }
    if (value.brand === "biondaymora" && value.consent !== true) {
      ctx.addIssue({ code: "custom", path: ["consent"], message: "Acepta el tratamiento de datos para participar." });
    }
    if (!value.productInterest || value.productInterest.length < 2) {
      ctx.addIssue({ code: "custom", path: ["productInterest"], message: "Cuéntanos qué producto compraste o te interesó." });
    }
  });

export type GiftLeadInput = z.infer<typeof giftLeadSchema>;
