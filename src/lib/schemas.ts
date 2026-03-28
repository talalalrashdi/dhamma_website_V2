import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().optional(),
  purpose: z
    .enum(["creative-writing", "digital-communication", "visual-content"])
    .optional(),
  message: z.string().min(10),
});

export const checkoutSchema = z.object({
  items: z.array(
    z.object({
      id: z.string(),
      name: z.string(),
      price: z.number().positive(),
    }),
  ),
  shipping: z
    .object({
      method: z.enum(["pickup", "delivery"]),
      fee: z.number().min(0),
      address: z
        .object({
          region: z.string().min(2),
          city: z.string().min(2),
          phone: z.string().min(2),
        })
        .optional(),
    })
    .optional(),
  customer: z
    .object({
      name: z.string().min(2),
      email: z.string().email(),
      phone: z.string().optional(),
    })
    .optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;
export type CheckoutInput = z.infer<typeof checkoutSchema>;
