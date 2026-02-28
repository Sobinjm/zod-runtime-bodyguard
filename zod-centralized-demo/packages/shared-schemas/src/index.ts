import { z } from "zod";


// --- Enums / Discriminated Unions Setup ---
export const RoleEnum = z.enum(["user", "admin", "moderator"]);
export type Role = z.infer<typeof RoleEnum>;

const AddressSchema = z.object({
    street: z.string().min(1, "Street is required"),
    city: z.string().min(1, "City is required"),
    zipCode: z.string().optional().default("00000"),
});

// --- User Registration Schema ---
// Demonstrates: strict(), object(), string().email(), min(), refine(), nested object
export const UserRegistrationSchema = z.object({
    username: z.string().min(3, "Username must be at least 3 characters"),
    email: z.string().email("Invalid email format"),
    password: z.string().min(8, "Password must be at least 8 characters"),
    confirmPassword: z.string(),
    age: z.number().min(18, "Must be at least 18 years old").optional().default(18),
    role: RoleEnum.default("user"),
    address: AddressSchema.optional(),
    preferences: z.array(z.string()).optional().default([]),
})
    .strict()
    .refine((data) => data.password === data.confirmPassword, {
        message: "Passwords don't match",
        path: ["confirmPassword"],
    });

export type UserRegistration = z.infer<typeof UserRegistrationSchema>;

// --- Login Schema ---
// Demonstrates: default message overrides
export const LoginSchema = z.object({
    email: z.string().email("Please provide a valid email"),
    password: z.string().min(1, "Password is required"),
});

export type Login = z.infer<typeof LoginSchema>;

// --- User Query Schema ---
// Demonstrates: transform()
export const UserQuerySchema = z.object({
    limit: z.string()
        .optional()
        .transform((val) => (val ? parseInt(val, 10) : 10)),
    role: RoleEnum.optional(),
});

export type UserQuery = z.infer<typeof UserQuerySchema>;

// --- User Param Schema ---
export const UserParamSchema = z.object({
    id: z.string().uuid("Invalid User ID format"),
});

export type UserParam = z.infer<typeof UserParamSchema>;
