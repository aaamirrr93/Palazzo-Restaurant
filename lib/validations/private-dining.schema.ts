import { z } from "zod";

export const privateDiningSchema = z.object({
  name: z.string().min(2, "Please tell us your name."),
  email: z.string().email("Please enter a valid email address."),
  date: z.string().min(1, "Please choose a date."),
  guests: z
    .string()
    .min(1, "Please tell us how many guests.")
    .refine((value) => {
      const count = Number(value);
      return Number.isInteger(count) && count >= 6 && count <= 14;
    }, "The Cellar Room seats 6 to 14 guests."),
  occasion: z.string().min(1, "Please choose an occasion."),
  message: z.string().max(800, "Please keep the message under 800 characters."),
});

export type PrivateDiningValues = z.infer<typeof privateDiningSchema>;
