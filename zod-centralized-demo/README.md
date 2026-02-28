# Zod 4.0 – Centralized Validation for Full-Stack Type Safety

This repository contains the companion code for the talk **"Zod 4.0 – Centralized Validation for Full-Stack Type Safety"**.

## 🚀 Project Overview

In traditional full-stack development, validation logic is often duplicated:
1. Frontend checks forms to provide good UI/UX.
2. Backend checks requests to protect databases.

This leads to bugs, duplicate code, and out-of-sync types.

**The Solution? Centralized Validation.**
By creating a `shared-schemas` package powered by [Zod](https://zod.dev), we define validation rules **once**. Both the React frontend and Express backend import these exact same rules, guaranteeing 100% sync between client constraints, server types, and runtime validation.

## 🏗 Architecture

```
Client (React)
      ↓
Shared Zod Schema
      ↓
Express API
      ↓
Database
```

### 📂 Folder Structure
- `packages/shared-schemas`: Single source of truth for all Zod schemas and inferred TS types.
- `apps/server`: Express backend featuring validation middleware.
- `apps/client`: React Vite app using `react-hook-form` and `@hookform/resolvers/zod`.

## ⚡ Quick Setup

### Prerequisites
- Node.js (v18+)

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/zod-centralized-validation-demo.git

# Install dependencies for both apps and packages (uses NPM workspaces)
cd zod-centralized-validation-demo
npm install

# Build the shared schemas package
npm run build:schemas
```

### Running the Project

Run both frontend and backend concurrently:
```bash
npm run dev
```

Alternatively, run them separately:
- **Server:** `npm run dev:server` (runs on http://localhost:3001)
- **Client:** `npm run dev:client` (runs on http://localhost:3000)

## 📡 Example API Requests (Curl)

### 1. Valid Registration
```bash
curl -X POST http://localhost:3001/register \
-H "Content-Type: application/json" \
-d '{"username": "Alice", "email": "alice@example.com", "password": "securepassword", "confirmPassword": "securepassword", "age": 25}'
```

### 2. Invalid Registration (Triggers Zod Error)
```bash
curl -X POST http://localhost:3001/register \
-H "Content-Type: application/json" \
-d '{"username": "Al", "email": "not-an-email", "password": "short", "confirmPassword": "mismatch"}'
```

*(You will receive properly formatted Zod 4 error messages targeting the specific fields.)*

## 📈 Why this scales in Production
- **Zero Duplication**: Update a minimum password length from 8 to 12 characters in *one* file, and both the form UI and the API endpoint immediately respect the new rule.
- **Zod 4 Improvements**: Enjoy faster compile times and better tree-shaking, resulting in lighter frontend bundles.
- **End-to-end Type Safety**: Not just build-time interfaces, but robust security at runtime. Validate Everything. Trust Nothing.
