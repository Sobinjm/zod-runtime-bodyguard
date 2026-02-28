"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserParamSchema = exports.UserQuerySchema = exports.LoginSchema = exports.UserRegistrationSchema = exports.RoleEnum = void 0;
var zod_1 = require("zod");

// --- Enums / Discriminated Unions Setup ---
exports.RoleEnum = zod_1.z.enum(["user", "admin", "moderator"]);
var AddressSchema = zod_1.z.object({
    street: zod_1.z.string().min(1, "Street is required"),
    city: zod_1.z.string().min(1, "City is required"),
    zipCode: zod_1.z.string().optional().default("00000"),
});
// --- User Registration Schema ---
// Demonstrates: strict(), object(), string().email(), min(), refine(), nested object
exports.UserRegistrationSchema = zod_1.z.object({
    username: zod_1.z.string().min(3, "Username must be at least 3 characters"),
    email: zod_1.z.string().email("Invalid email format"),
    password: zod_1.z.string().min(8, "Password must be at least 8 characters"),
    confirmPassword: zod_1.z.string(),
    age: zod_1.z.number().min(18, "Must be at least 18 years old").optional().default(18),
    role: exports.RoleEnum.default("user"),
    address: AddressSchema.optional(),
    preferences: zod_1.z.array(zod_1.z.string()).optional().default([]),
})
    .strict()
    .refine(function (data) { return data.password === data.confirmPassword; }, {
        message: "Passwords don't match",
        path: ["confirmPassword"],
    });
// --- Login Schema ---
// Demonstrates: default message overrides
exports.LoginSchema = zod_1.z.object({
    email: zod_1.z.string().email("Please provide a valid email"),
    password: zod_1.z.string().min(1, "Password is required"),
});
// --- User Query Schema ---
// Demonstrates: transform()
exports.UserQuerySchema = zod_1.z.object({
    limit: zod_1.z.string()
        .optional()
        .transform(function (val) { return (val ? parseInt(val, 10) : 10); }),
    role: exports.RoleEnum.optional(),
});
// --- User Param Schema ---
exports.UserParamSchema = zod_1.z.object({
    id: zod_1.z.string().uuid("Invalid User ID format"),
});
