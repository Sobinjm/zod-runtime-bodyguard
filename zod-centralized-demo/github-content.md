# GitHub Content: Centralized Validation with Zod 4.0

## Repository Details

**Repository Name Suggestion:**  
`zod-centralized-validation-demo`

**Repository Description:**  
A complete Full-Stack Monorepo demonstrating how to use Zod 4.0 as a single source of truth for runtime validation across React (Frontend) and Express (Backend).

**Suggested Tags:**  
`typescript`, `zod`, `react`, `express`, `monorepo`, `validation`, `react-hook-form`, `javascript-meetup`, `type-safety`

---

## README Badge Section

```markdown
[![TypeScript](https://img.shields.io/badge/TypeScript-5.2-blue?logo=typescript)](https://www.typescriptlang.org/)
[![Zod](https://img.shields.io/badge/Zod-4.0-3068b7?logo=zod)](https://zod.dev/)
[![React Hook Form](https://img.shields.io/badge/React%20Hook%20Form-%23EC5990.svg?logo=reacthookform&logoColor=white)](https://react-hook-form.com/)
[![Express.js](https://img.shields.io/badge/express.js-%23404d59.svg?logo=express&logoColor=%2361DAFB)](https://expressjs.com/)
```

---

## Demo GIF Description

**Filename:** `demo.gif`

**Description:**  
An animated GIF demonstrating:
1. User types in a weak password ("123") in the React form.
2. The form instantly shows the Zod validation error ("Must be at least 8 characters").
3. Changing the schema locally in `/packages/shared-schemas` instantly updates the validation criteria on the React UI and the Express backend (split-screen terminal view).
*(Place `demo.gif` in the repository root and link it in the README.md headers)*

---

## Commit History

**First Commit Message:**  
`feat: initial commit - Full-stack monorepo with Zod centralized validation`

**v1.0 Release Note:**
```markdown
# Release v1.0.0: Zod Centralized Validation

This milestone represents the complete code used for the JS-Mavens Meetup Talk: **"Zod 4.0 – Centralized Validation for Full-Stack Type Safety"**.

### Included features:
- **Shared Schemas:** A dedicated package containing single source of truth Zod validators automatically inferred as TypeScript definitions.
- **Express Backend Middleware:** Generic middleware mapping validation automatically to `req.body`, `req.query`, and `req.params`.
- **React Hook Form Integration:** A fully reactive Vite application demonstrating real-time validation without duplicate logic.

Ready to plug and play!
```
