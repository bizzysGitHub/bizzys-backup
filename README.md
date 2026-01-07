# Bizzy’s Backup v1

A secure, user-authenticated backup platform built with **Next.js (App Router)** and **Supabase**, designed to allow users to upload and manage private backups in their own isolated storage folders.

This repository currently represents **Phase 1: Auth + Secure Storage Foundations**.

---

## 🚀 Tech Stack

- Next.js 15 (App Router)
- TypeScript
- Supabase
  - Authentication
  - Storage (private buckets)
- Tailwind CSS
- Modern Supabase SSR APIs (non-deprecated)

---

## ✅ Current Features

### Authentication
- Email + password authentication via Supabase
- Server-side user enforcement using a `requireUser()` pattern
- Automatic redirect to login for unauthenticated access
- Strong typing using Supabase `User` types

### Storage
- Private Supabase Storage bucket: `backups`
- Row-level policies enforcing:
  - Users can only INSERT, SELECT, and DELETE within their own folder
  - Bucket is private (no public access)
- Policy-driven security (no client trust)

### Architecture
- Server-side Supabase client factory (SSR-safe)
- Clear separation of client, server, and auth logic
- No deprecated Supabase APIs
- Cookie handling aligned with upcoming Supabase changes (`getAll` / `setAll`)

---

## 📁 Project Structure (Relevant Parts)

```txt
app/
  ├─ login/
  ├─ dashboard/
  └─ layout.tsx

lib/
  └─ supabase/
      ├─ client.ts
      ├─ server.ts
      └─ auth.ts

components/
  └─ auth/

styles/
  └─ globals.css