
import { z } from "zod";

export const authSchema = z.object({

    businessName: z.string()
        .trim()
        .min(3, "Business name must contain at least 3 characters"),

    contactPerson: z.string()
        .trim()
        .min(3, "Contact person name must contain at least 3 characters"),

    phone: z.string()
        .regex(/^[6-9]\d{9}$/, "Invalid mobile number"),

    category: z.string()
        .trim()
        .min(1, "Please enter business category"),

    creditLimit: z.number()
        .finite()
        .min(0, "Credit limit cannot be negative"),

    openingBalance: z.number()
        .finite()
        .min(0, "Opening balance cannot be negative"),

    email: z.string()
        .min(1, "Email is required")
        .email("Invalid email address"),
    
    password: z.string()
        .min(8, "Password must contain at least 8 characters"),

});

export type authFormData = z.infer<typeof authSchema>;
