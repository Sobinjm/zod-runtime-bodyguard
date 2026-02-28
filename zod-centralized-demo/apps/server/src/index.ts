import express, { Request, Response, NextFunction } from "express";
import cors from "cors";
import { z } from "zod";
import {
    UserRegistrationSchema,
    LoginSchema,
    UserParamSchema,
    UserQuerySchema
} from "shared-schemas";

const app = express();
app.use(express.json());
app.use(cors());


// TypeScript only exists during development and compilation.
// At runtime, all TS types are stripped away and Express receives unknown data.
// A malicious user can send anything, bypassing TS interfaces entirely.

// By using `shared-schemas`, we guarantee that the backend enforces the exact same rules
// that the frontend uses for form validation. No duplication, single source of truth.

const validate = (options: { body?: z.ZodTypeAny; query?: z.ZodTypeAny; params?: z.ZodTypeAny }) => {
    return (req: Request, res: Response, next: NextFunction) => {
        try {
            if (options.body) req.body = options.body.parse(req.body);
            if (options.query) req.query = options.query.parse(req.query);
            if (options.params) req.params = options.params.parse(req.params);
            next();
        } catch (error) {
            if (error instanceof z.ZodError) {
                // Formatting Zod errors properly
                res.status(400).json({
                    status: "error",
                    errors: error.flatten().fieldErrors,
                    rawErrors: error.errors
                });
            } else {
                res.status(500).json({ error: "Internal Server Error" });
            }
        }
    };
};

app.post("/register", validate({ body: UserRegistrationSchema }), (req: Request, res: Response) => {
    // `req.body` is fully validated and inferred correctly here
    console.log("Valid registration received:", req.body);
    res.status(201).json({ message: "Registration successful", user: req.body });
});

app.post("/login", validate({ body: LoginSchema }), (req: Request, res: Response) => {
    console.log("Login attempt:", req.body.email);
    res.json({ message: "Login successful", token: "fake-jwt-token" });
});

app.get("/users/:id", validate({ params: UserParamSchema, query: UserQuerySchema }), (req: Request, res: Response) => {
    // `req.params.id` is strictly checked to be a UUID
    // `req.query.limit` is transformed into a number
    console.log("Fetching user UUID:", req.params.id);
    console.log("Pagination limit:", req.query.limit);

    res.json({ id: req.params.id, username: "testuser", role: req.query.role || "user" });
});

const PORT = 3001;
app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});
