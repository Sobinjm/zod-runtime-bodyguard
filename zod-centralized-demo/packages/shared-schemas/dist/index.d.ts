import { z } from "zod";
export declare const RoleEnum: z.ZodEnum<["user", "admin", "moderator"]>;
export type Role = z.infer<typeof RoleEnum>;
export declare const UserRegistrationSchema: z.ZodEffects<z.ZodObject<{
    username: z.ZodString;
    email: z.ZodString;
    password: z.ZodString;
    confirmPassword: z.ZodString;
    age: z.ZodDefault<z.ZodOptional<z.ZodNumber>>;
    role: z.ZodDefault<z.ZodEnum<["user", "admin", "moderator"]>>;
    address: z.ZodOptional<z.ZodObject<{
        street: z.ZodString;
        city: z.ZodString;
        zipCode: z.ZodDefault<z.ZodOptional<z.ZodString>>;
    }, "strip", z.ZodTypeAny, {
        street: string;
        city: string;
        zipCode: string;
    }, {
        street: string;
        city: string;
        zipCode?: string | undefined;
    }>>;
    preferences: z.ZodDefault<z.ZodOptional<z.ZodArray<z.ZodString, "many">>>;
}, "strict", z.ZodTypeAny, {
    username: string;
    email: string;
    password: string;
    confirmPassword: string;
    age: number;
    role: "user" | "admin" | "moderator";
    preferences: string[];
    address?: {
        street: string;
        city: string;
        zipCode: string;
    } | undefined;
}, {
    username: string;
    email: string;
    password: string;
    confirmPassword: string;
    age?: number | undefined;
    role?: "user" | "admin" | "moderator" | undefined;
    address?: {
        street: string;
        city: string;
        zipCode?: string | undefined;
    } | undefined;
    preferences?: string[] | undefined;
}>, {
    username: string;
    email: string;
    password: string;
    confirmPassword: string;
    age: number;
    role: "user" | "admin" | "moderator";
    preferences: string[];
    address?: {
        street: string;
        city: string;
        zipCode: string;
    } | undefined;
}, {
    username: string;
    email: string;
    password: string;
    confirmPassword: string;
    age?: number | undefined;
    role?: "user" | "admin" | "moderator" | undefined;
    address?: {
        street: string;
        city: string;
        zipCode?: string | undefined;
    } | undefined;
    preferences?: string[] | undefined;
}>;
export type UserRegistration = z.infer<typeof UserRegistrationSchema>;
export declare const LoginSchema: z.ZodObject<{
    email: z.ZodString;
    password: z.ZodString;
}, "strip", z.ZodTypeAny, {
    email: string;
    password: string;
}, {
    email: string;
    password: string;
}>;
export type Login = z.infer<typeof LoginSchema>;
export declare const UserQuerySchema: z.ZodObject<{
    limit: z.ZodEffects<z.ZodOptional<z.ZodString>, number, string | undefined>;
    role: z.ZodOptional<z.ZodEnum<["user", "admin", "moderator"]>>;
}, "strip", z.ZodTypeAny, {
    limit: number;
    role?: "user" | "admin" | "moderator" | undefined;
}, {
    role?: "user" | "admin" | "moderator" | undefined;
    limit?: string | undefined;
}>;
export type UserQuery = z.infer<typeof UserQuerySchema>;
export declare const UserParamSchema: z.ZodObject<{
    id: z.ZodString;
}, "strip", z.ZodTypeAny, {
    id: string;
}, {
    id: string;
}>;
export type UserParam = z.infer<typeof UserParamSchema>;
