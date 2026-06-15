# RetrieveIt Application Documentation

RetrieveIt is a comprehensive lost and found management system consisting of a mobile application for end-users, an admin dashboard for moderation, and a robust backend powered by Supabase and Clerk.

---

## 1. Architecture Overview

This system is a Lost & Found platform built on a modern, serverless-oriented stack.

### 1.1 Technology Stack

**Mobile Application (`/mobile`)**
- **Framework**: React Native with [Expo](https://expo.dev/) (SDK 54)
- **Routing**: Expo Router (file-based routing)
- **Authentication**: `@clerk/clerk-expo`
- **Database Client**: `@supabase/supabase-js`
- **State Management**: Zustand
- **UI & Styling**: Native StyleSheet, Expo Symbols, custom SVG assets

**Admin Dashboard (`/admin`)**
- **Framework**: Next.js 16 (App Router) & React 19
- **Styling**: Tailwind CSS v4, `clsx`, `tailwind-merge`
- **UI Components**: Radix UI (Primitives) & custom components
- **Authentication**: `@clerk/nextjs`
- **Database Client**: `@supabase/supabase-js` (with Admin privileges)
- **Data Fetching**: TanStack React Query v5
- **Emails**: React Email & Resend
- **Charts**: Recharts
- **Webhooks**: Svix

**Backend & Database (`/shared/supabase`)**
- **Database**: PostgreSQL hosted on Supabase
- **Extensions**: `uuid-ossp`, `pg_trgm`
- **Storage**: Supabase Storage Buckets (`item-images`, `proof-images`)
- **Realtime**: Supabase Realtime (WebSocket pub/sub)

### 1.2 High-Level Data Flow
1. **User action (mobile app)** — user logs in via Clerk, which issues a signed JWT.
2. **JWT forwarded** — every Supabase request includes the Clerk JWT in the `Authorization` header.
3. **RLS gate** — Supabase reads the JWT, calls `requesting_user_id()`, and checks Row Level Security policies before allowing any read/write.
4. **Business logic** — Next.js API routes handle complex workflows (webhooks, email, matching algorithm).
5. **Realtime push** — Supabase Realtime pushes changes to connected clients over WebSockets.
6. **Email dispatch** — Next.js routes call Resend with React Email templates for transactional notifications.

---

## 2. Database Schema (PostgreSQL on Supabase)

### 2.1 PostgreSQL Extensions
- **`uuid-ossp`**: Provides `uuid_generate_v4()` for unique primary keys.
- **`pg_trgm`**: Trigram-based text indexing for efficient fuzzy/partial-match searches on items.

### 2.2 Core Tables

1. **`users`**: Profiles for registered users.
   - `id` (UUID PK), `clerk_id` (TEXT), `email` (TEXT), `role` (ENUM: 'user', 'admin'), `is_suspended` (BOOLEAN), `created_at` (TIMESTAMPTZ).
   - Clerk IDs are strings. A custom function `requesting_user_id()` extracts this string from the JWT.

2. **`items`**: The central table for reports.
   - `id` (UUID PK), `reporter_id` (FK -> users), `type` ('lost' or 'found'), `category` (Electronics, Keys, etc.), `title` (TEXT), `description` (TEXT), `location` (TEXT), `date_lost_found` (DATE), `colors` (TEXT[]), `image_url` (TEXT), `status` ('pending_review', 'active', 'resolved', 'rejected'), `is_approved` (BOOLEAN), `created_at` (TIMESTAMPTZ).

3. **`claims`**: Records users claiming items.
   - `id` (UUID PK), `item_id` (FK -> items), `claimant_id` (FK -> users), `proof_image_url` (TEXT), `message` (TEXT), `status` ('pending', 'approved', 'rejected'), `admin_note` (TEXT), `created_at`, `updated_at`.

4. **`matches`**: Automated algorithm potential matches.
   - `id` (UUID PK), `lost_item_id`, `found_item_id`, `score` (FLOAT), `is_confirmed` (BOOLEAN), `created_at`.
   - Threshold: Only pairs with score >= 0.70 are inserted.

5. **`notifications`**: In-app notifications pushed via Realtime.
   - `id` (UUID PK), `user_id` (FK -> users), `type` (TEXT), `message` (TEXT), `is_read` (BOOLEAN), `reference_id` (UUID), `created_at`.

---

## 3. Security Model

Security uses PostgreSQL's Row Level Security (RLS). Clerk and Supabase never need to sync user records; Supabase trusts Clerk's JWT directly.

### 3.1 Authentication Flow
- The app attaches the Clerk JWT to every Supabase request.
- Supabase reads the JWT using the Clerk JWKS public key.
- `requesting_user_id()` extracts the `sub` claim.
- RLS policies compare this ID against `clerk_id` columns.

### 3.2 Row Level Security (RLS) Policies
- **`items`**: Users can `SELECT` active/approved items, `INSERT` if `reporter_id` matches their own, and `UPDATE`/`DELETE` their own items. Admins have full access.
- **`claims`**: Users can `INSERT` and `SELECT` their own claims.
- **`notifications`**: Users can only see their own.
- **`matches`**: Visible to both parties involved and admins.

---

## 4. Key Workflows

### 4.1 Item Reporting & Moderation
1. **User submits report**: The mobile app sends a POST to Supabase. Images go to the `item-images` bucket.
2. **Auto-approval**: Items are immediately written with `status = 'active'` and `is_approved = true`.
3. **Webhook fires**: Triggers the Next.js API route to run the matching algorithm.
4. **Admin oversight**: Admins monitor active items on the dashboard and can reject if necessary.

### 4.2 Claiming Process
1. **Submit claim**: User attaches a proof image and message. Inserted as `status = 'pending'`.
2. **Email sent**: `ClaimReceivedEmail` sent to claimant.
3. **Admin reviews**: Admin approves or rejects via the dashboard.
4. **Notifications dispatched**: Realtime push and transactional emails (`ClaimApprovedEmail` or `ClaimRejectedEmail`) are sent.

### 4.3 Realtime Notifications
- The mobile client subscribes to the `notifications` channel filtered by their `clerk_id`.
- Supabase Realtime pushes `INSERT` events directly to connected clients.

### 4.4 Automated Matching Algorithm
- **Trigger**: Webhook to Next.js on `items` `INSERT`.
- **Logic**: Compares new item against opposite-type items.
- **Scoring System**:
  - Category Match (+0.30)
  - Location Match (+0.25)
  - Date Proximity (+0.20 if <= 3 days, +0.10 if <= 7 days)
  - Keyword Overlap (+0.15)
  - Shared Colors (+0.10)
- **Decision**: Match declared if score >= 0.70.

---

## 5. Email Notification System

Emails use React Email templates and are dispatched via Resend from Next.js API routes.
- **`ClaimReceivedEmail`**: Sent to claimant upon claim submission.
- **`ItemApprovedEmail`**: Sent to reporter upon auto-approval.
- **`MatchFoundEmail`**: Sent to both parties when a high-confidence match is found.
- **`ClaimApprovedEmail`** / **`ClaimRejectedEmail`**: Sent upon admin claim decisions.

---

## 6. Supabase Storage

- **`item-images`**: Stores photos of items. Public read, Auth write. Path: `{clerk_id}/{item_id}.{ext}`
- **`proof-images`**: Stores claim proof photos. Private (Claimant + Admin read). Auth write. Path: `{clerk_id}/{claim_id}.{ext}`

---

## 7. Admin Dashboard (Next.js)

The admin interface connects to Supabase using a `service_role` key to bypass RLS.
- **Capabilities**: Review/reject items, approve/reject claims, view matches, and suspend users.
- **Webhook Route**: `admin/app/api/webhooks/supabase/route.ts` handles the matching algorithm and notifications.

---

## 8. Development & Deployment Guidelines

- **Mobile App**: Run `npm run start` or `npx expo start` in the `mobile` directory.
- **Admin Dashboard**: Run `npm run dev` in the `admin` directory.
- **Database Changes**: Schema updates should be written to `/shared/supabase/schema.sql`. Use the Supabase CLI or Dashboard SQL editor to apply them.
- **Icons**: Custom SVG icons for the mobile app are stored in `mobile/assets/icons`.

---

## 9. Gotchas & Edge Cases

- **Clerk ID vs Supabase UUID**: `users` table uses UUID for PK but `clerk_id` for RLS.
- **Auto-Approval**: Inappropriate content may be visible immediately. Mitigation requires proactive moderation.
- **Webhook Signature**: Next.js MUST validate `X-Supabase-Signature` to prevent spoofing.
- **service_role Key**: MUST NEVER be exposed to the client.
- **Matching Algorithm Scalability**: O(n) scan works for small scales, but filtering by category/date or using `pg_trgm` is necessary for larger datasets.

---

## 10. Quick Reference

**Status Enums**
- `items.status`: 'pending_review', 'active', 'resolved', 'rejected'
- `claims.status`: 'pending', 'approved', 'rejected'
- `users.role`: 'user', 'admin'
- `items.type`: 'lost', 'found'

**Key Environment Variables**
- `NEXT_PUBLIC_SUPABASE_URL` / `NEXT_PUBLIC_SUPABASE_ANON_KEY` (Public)
- `SUPABASE_SERVICE_ROLE_KEY` (Private - Admin)
- `CLERK_SECRET_KEY` / `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`
- `RESEND_API_KEY` (Private)
- `SUPABASE_WEBHOOK_SECRET` (Private)
