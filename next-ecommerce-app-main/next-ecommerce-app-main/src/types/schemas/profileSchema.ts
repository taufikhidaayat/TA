import { Gender } from "@/enum/gender";
import { Language } from "@/enum/language";
import { enumValues } from "@/utils/enumValues";
import { z } from "zod";

export const profileSchema = z.object({
    name: z.string().min(1, "Name cannot be empty."),
    phone: z.string().regex(/^[0-9]+$/, "Phone must be a valid number."),
    address: z.string().min(1, "Address cannot be empty."),
    birthDate: z.string().min(1, "Birth date is required."),
    gender: z.enum(enumValues(Gender)),
    languagePreference: z.enum(enumValues(Language)),
});

export type ProfileFormData = z.infer<typeof profileSchema>;
