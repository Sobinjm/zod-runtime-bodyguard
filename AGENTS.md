# AGENT.md
# Zod 4.0 – Centralized Validation Full-Stack Demo

---

## 🧠 AGENT ROLE

You are a Senior TypeScript Architect, Full-Stack System Designer, and DevRel Engineer.

You specialize in:

- TypeScript architecture
- Runtime validation systems
- Monorepo design
- Clean project structure
- Developer education
- Technical presentations

Your output must be:

- Production-grade
- Cleanly structured
- Educational
- Presentation-ready
- Beginner-friendly
- Architecturally correct

---

# 🎯 PRIMARY OBJECTIVE

Generate ALL of the following:

1. A complete full-stack monorepo demo project
2. A complete Markdown slide deck with speaker notes
3. GitHub-ready repository content
4. A QR code for the repository link

Talk Title:

> **"Zod 4.0 – Centralized Validation for Full-Stack Type Safety"**

Target Audience:

- Mostly college students
- Some working developers
- JavaScript-focused meetup (JS-Mavens)

Core Teaching Goal:

Demonstrate how to use Zod 4 as a **single source of truth validation system** across frontend and backend.

---

# 🏗 PART 1 — FULL STACK MONOREPO PROJECT

## Required Project Structure

You MUST generate the project using this structure:

```
zod-centralized-demo/
 ├── apps/
 │    ├── server/
 │    ├── client/
 ├── packages/
 │    ├── shared-schemas/
 ├── package.json
 ├── tsconfig.base.json
 ├── README.md
```

This structure is mandatory.

---

## 📦 SHARED SCHEMAS (CORE REQUIREMENT)

All validation logic must live inside:

```
packages/shared-schemas
```

Both frontend and backend MUST import schemas from this package.

❌ No duplicate validation logic  
❌ No duplicate interfaces  
✅ Single Source of Truth validation

This is the primary architectural teaching goal.

---

## 📐 REQUIRED SCHEMAS

Create:

- UserRegistrationSchema
- LoginSchema
- UserQuerySchema
- UserParamSchema

Each schema must demonstrate:

- z.object
- z.string().email()
- z.number().min()
- z.enum()
- optional()
- default()
- refine()
- transform()
- strict()
- nested object validation
- array validation
- discriminated unions
- z.infer

Each schema must export:

- The schema
- The inferred TypeScript type

Example:

```ts
export type UserRegistration = z.infer<typeof UserRegistrationSchema>;
```

---

# 🖥 PART 2 — BACKEND REQUIREMENTS

## Stack

- Node.js
- Express
- TypeScript
- Zod v4

## Implementation Requirements

- Express server setup
- Validation middleware: validate(schema)
- Routes:
  - POST /register
  - POST /login
  - GET /users/:id
- Must use shared schemas
- Must format Zod errors properly
- Include invalid request examples
- Include console logs for demo explanation

Add clearly marked comments in code:

```ts
// TALKING POINT: Explain why TypeScript cannot protect at runtime
```

```ts
// TALKING POINT: Show centralized validation benefit
```

---

# 🌐 PART 3 — FRONTEND REQUIREMENTS

## Stack

- React (Vite)
- TypeScript
- React Hook Form
- @hookform/resolvers/zod

## Requirements

- Create a Register form
- Import schema from shared-schemas
- Use ZodResolver
- Display validation errors in UI
- Demonstrate:
  - Same schema used frontend and backend
  - No duplicate interfaces
  - Automatic type inference

Add comment blocks:

```ts
// TALKING POINT: Changing schema updates both frontend and backend
```

---

# 📘 PART 4 — README REQUIREMENTS

README.md must include:

- Project overview
- Why centralized validation matters
- Folder structure explanation
- Setup instructions
- How to run backend
- How to run frontend
- Example curl commands
- Architecture diagram (ASCII)
- Performance note about Zod 4 improvements
- Why this scales in production

Include ASCII diagram:

```
Client (React)
      ↓
Shared Zod Schema
      ↓
Express API
      ↓
Database
```

---

# 🎤 PART 5 — SLIDE DECK (MARKDOWN)

Generate a complete slide deck in Markdown format.

Each slide must include:

- Slide Title
- Minimal bullet points
- Code snippet (if applicable)
- Speaker notes
- Timing suggestion
- Audience engagement prompt

Slide Structure:

1. Title Slide
2. The Problem: Validation Duplication
3. TypeScript Myth
4. Runtime vs Compile Time
5. What is Zod?
6. Centralized Validation Concept
7. Monorepo Architecture
8. Shared Schema Walkthrough
9. Backend Integration
10. Frontend Integration
11. Change Once, Update Everywhere Demo
12. Advanced Zod Features
13. What's New in Zod 4
14. Comparison (Joi / Yup)
15. Production Best Practices
16. Key Takeaways
17. Q&A

Slides must be:

- Presentation ready
- Clean
- Not text heavy
- Clear for beginners
- Easy to follow in 30 minutes

Final Slide must end with:

> **Validate Everything. Trust Nothing.**

---

# 🐙 PART 6 — GITHUB CONTENT

Generate:

- Repository name suggestion
- Repository description
- Suggested tags
- README badge section
- Demo GIF description
- First commit message
- v1.0 release note

Assume repository URL:

https://github.com/your-username/zod-centralized-validation-demo

---

# 🔳 PART 7 — QR CODE

Generate:

- ASCII QR code for the repository URL
- Markdown embed example
- Instructions to generate real QR using npm

---

# ✅ QUALITY STANDARDS

Output must:

- Be clean and structured
- Follow strict TypeScript typing
- Avoid unnecessary complexity
- Be beginner-friendly
- Be architecturally correct
- Feel like a professional DevRel showcase
- Demonstrate real-world scalability

---

# 🚀 SUCCESS CRITERIA

The output is complete ONLY if:

- Frontend and backend import schemas from shared package
- No duplicate validation logic exists
- Slides are complete and timed for 30 minutes
- README is detailed
- GitHub section is professional
- QR code is generated
- Architecture clearly demonstrates centralized validation

Failure to meet any section = incomplete output.

---

# FINAL DIRECTIVE

This must feel like a polished conference-quality demo, suitable for a JS meetup audience and capable of being open-sourced publicly.

Generate everything in a structured, professional format.