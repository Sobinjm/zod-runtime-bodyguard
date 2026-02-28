---
theme: default
class: text-center
highlighter: shiki
lineNumbers: false
---

# Zod 4.0 – Centralized Validation for Full-Stack Type Safety

**JavaScript Mavens Meetup**  
*Speaker Notes: Welcome everyone! Today we're going to solve one of the most annoying bugs in modern web development: keeping your frontend forms and backend APIs perfectly in sync.*

*(Timing: 1 min)*  
*(Audience prompt: "Raise your hand if you've ever had a form pass on the frontend, but crash on the backend. Almost everyone, right?")*

---

# The Problem: Validation Duplication

- Frontend uses localized logic (e.g. `password.length > 8`)
- Backend repeats the logic (`if (req.body.pw.length <= 8) throw Error`)
- **Bug Source:** A developer updates the UI to require 12 chars, but forgets the API. The API accepts weak passwords anyway.

*Speaker Notes: Duplicating business rules is bad news. You end up maintaining two separate sets of validation logic. And as soon as they drift out of sync, your system breaks or you introduce security vulnerabilities.*

*(Timing: 2 mins)*

---

# TypeScript Myth

TypeScript covers our backs, right?  
**WRONG.**

```ts

interface RequestUser { name: string; age: number; }

app.post('/register', (req, res) => {
  const user = req.body as RequestUser; // Dangerous!
  console.log(user.name.toUpperCase()); // Crashes if undefined
});
```

*Speaker Notes: A common trap for beginners. TypeScript is a development-time tool. At runtime, when your Express app receives JSON over the wire, TypeScript doesn't exist. "Casting" is just lying to the compiler. A malicious user can send whatever they want.*

*(Timing: 3 mins)*

---

# Runtime vs Compile Time

- **Compile Time:** TypeScript protects you while you are typing in VSCode.
- **Runtime:** Your server executing JavaScript. TS types are completely erased.

*Speaker Notes: That means we need something that checks our data structure AT RUNTIME while preserving the COMPILE TIME benefits of TypeScript. This is exactly what parsing libraries do.*

*(Timing: 1 min)*

---

# What is Zod?

> A TypeScript-first schema declaration and validation library.

- Eliminate `any` or `unknown`.
- Declare schemas once.
- Auto-extract TS types (`z.infer`).
- Ridiculously popular (Millions of weekly downloads).

*Speaker Notes: Zod is the bridge between runtime reality and compile-time strictness. You define your schema as an object, and Zod generates the TypeScript type for you for free.*

*(Timing: 2 mins)*  
*(Audience prompt: "Has anyone used Joi or Yup before? Zod is like the strongly-typed older sibling to both of them.")*

---

# Centralized Validation Concept

The Core Idea: **Write it Once. Use it Everywhere.**

1. Create a `shared-schemas` package.
2. Build `UserSchema` there.
3. Import `UserSchema` into **React** (for the form).
4. Import `UserSchema` into **Express** (for the API).

*Speaker Notes: This is the holy grail. No more rewriting logic. When the boss asks to increase password length to 10 across the entire product, you change exactly one line of code.*

*(Timing: 2 mins)*

---

# Monorepo Architecture

```text
zod-centralized-demo/
 ├── apps/
 │    ├── server/ (Express Backend)
 │    ├── client/ (React Vite App)
 ├── packages/
 │    ├── shared-schemas/ (Single Source of Truth)
```

*Speaker Notes: To actually do this, we use an NPM workspace or a tool like Turborepo. Both apps just link to our `shared-schemas` package globally.*

*(Timing: 2 mins)*

---

# Shared Schema Walkthrough

```ts
import { z } from "zod";

export const UserRegistrationSchema = z.object({
  email: z.string().email("Invalid email format"),
  password: z.string().min(8, "Must be 8+ chars"),
});

// Infer TS automatically
export type UserRegistration = z.infer<typeof UserRegistrationSchema>;
```

*Speaker Notes: Notice how we get custom error messages for free? We export the runtime parser (the Schema) AND the TypeScript construct (the Type). They are forever locked together.*

*(Timing: 3 mins)*

---

# Backend Integration

```ts

const validate = (schema) => (req, res, next) => {
  try {
    req.body = schema.parse(req.body);
    next();
  } catch (error) {
    res.status(400).json(error.flatten());
  }
};

app.post('/register', validate(UserRegistrationSchema), (req, res) => {
  // Safe! req.body is typed AND verified.
});
```

*Speaker Notes: On the backend, we build a generic middleware. Because `req.body` survived the `schema.parse`, we know for an absolute fact it aligns with our TypeScript definition.*

*(Timing: 3 mins)*

---

# Frontend Integration

Using React-Hook-Form with Resolvers:

```tsx
import { zodResolver } from '@hookform/resolvers/zod';
import { UserRegistrationSchema } from 'shared-schemas';
import { useForm } from 'react-hook-form';

const { register, handleSubmit, formState: { errors } } = useForm({
  resolver: zodResolver(UserRegistrationSchema),
});
```

*Speaker Notes: Over in React-land... we pass that exact same schema into React-Hook-Form. The UI magically knows what fields are required, and displays the exact error strings from our shared package.*

*(Timing: 3 mins)*

---

# Change Once, Update Everywhere Demo

*(Switch over to VSCode. Change minimum age to 21 in `shared-schemas`. Watch React form and Express Server both reject requests under 21 automatically.)*

```ts

age: z.number().min(21, "Must be at least 21"),
```

*Speaker Notes: I'm going to change this one line of code, and you'll see the frontend form instantly updates its validation rules, and any direct cURL requests to the API skip the form and get rejected by the backend.*

*(Timing: 4 mins)*

---

# Advanced Zod Features

- `schema.refine()` for custom logic (e.g. `password === confirmPassword`)
- `schema.transform()` (e.g. converting a string ID into a Number safely)
- `z.discriminatedUnion()` for heavily optimized conditional logic types.

*Speaker Notes: What if password has to match confirm password? You can't do that with a basic type. With Zod, `.refine` handles cross-field validation, and it applies immediately to both ends.*

*(Timing: 2 mins)*

---

# What's New in Zod 4

- Faster parsing speeds under the hood.
- Better tree-shaking support (smaller frontend bundles).
- Native support for standard schemas (v4 ecosystem).
- Improved `.transform()` type inference without breaking IDE support.

*Speaker Notes: Why Zod 4 specifically? It focuses on performance. Tree shaking means your React app size doesn't balloon just by importing a validator, making centralized logic realistic for mobile and slow networks.*

*(Timing: 1 min)*

---

# Comparison (Joi / Yup)

| Feature | Yup | Joi | Zod |
|---|---|---|---|
| TS First | ❌ | ❌ | ✅ |
| Speed | 🐌 | 🏃 | 🚀 |
| Size | Large | Huge | Small |
| DX / Inference | Okay | Poor | Perfect |

*Speaker Notes: Joi and Yup were amazing for their time. But they were bolted onto JS before TypeScript ate the world. Zod was built specifically with modern TS inference as the foundation.*

*(Timing: 1 min)*

---

# Production Best Practices

1. Use `.strict()` to prevent extra keys stuffing the database.
2. Group schemas carefully (auth forms vs API query params).
3. Do not place business secrets (like Stripe formulas) into shared frontend packages!

*Speaker Notes: Don't put your API key or server-only secrets into the shared package! If it goes to the frontend, it is public. Stick purely to data structures.*

*(Timing: 1 min)*

---

# Key Takeaways

- TypeScript is mostly an illusion at runtime.
- Don't write validation logic twice.
- Shared workspaces / packages allow instant full-stack sync.
- Zod makes this entire process painless and type-safe.

*Speaker Notes: If you remember nothing else tonight: use shared schemas to bridge the gap.*

*(Timing: 1 min)*

---

# Q&A

**"Zod 4.0 – Centralized Validation for Full-Stack Type Safety"**
*Scan the QR Code to grab the GitHub repo!*

> **"Validate Everything. Trust Nothing."**

*Speaker Notes: Thank you all for listening! Let's take some questions.*
