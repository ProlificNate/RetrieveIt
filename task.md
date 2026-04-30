# RetrieveIt — Build Task List

## Phase 1: Foundation
- [x] Create shared TypeScript types (`shared/types/index.ts`)
- [x] Create SQL schema + RLS policies (`shared/supabase/schema.sql`)
- [x] Create seed data (`shared/supabase/seed.sql`)

## Phase 2: Admin Dashboard (Next.js)
- [x] Scaffold Next.js app in `admin/`
- [x] Install dependencies (Clerk, Supabase, Resend, Recharts, shadcn/ui, React Query)
- [x] Configure Tailwind + design tokens
- [x] Create shared types (`admin/types/index.ts`)
- [x] Create Supabase client (`admin/lib/supabase.ts`)
- [x] Create Resend client (`admin/lib/resend.ts`)
- [x] Layout: Sidebar + TopBar components
- [x] Dashboard overview page (stats + chart + recent activity)
- [x] Items management page + detail page
- [x] Claims management page + detail page
- [x] Users management page + detail page
- [x] Matches page
- [x] Analytics page
- [x] Clerk webhook API route
- [x] Email dispatch API route (integrated into approve/reject)
- [x] Middleware (protect /dashboard/*)
- [x] `.env.example`

## Phase 3: Email Templates
- [x] ClaimReceivedEmail
- [x] ClaimApprovedEmail
- [x] ClaimRejectedEmail
- [x] ItemApprovedEmail
- [x] ItemRejectedEmail
- [x] MatchFoundEmail

## Phase 4: Mobile App (Expo)
- [ ] Scaffold Expo app in `mobile/`
- [ ] Install dependencies (Clerk, Supabase, NativeWind, Zustand, etc.)
- [ ] Configure NativeWind + design tokens
- [ ] Shared types (`mobile/types/index.ts`)
- [ ] Supabase service init (`mobile/services/supabase.ts`)
- [ ] Services: items, claims, notifications, storage, match
- [ ] Zustand store
- [ ] Hooks: useItems, useClaims, useNotifications, useCurrentUser
- [ ] UI components: Button, Card, StatusBadge, Avatar, SearchBar, FilterSheet, ImagePicker
- [ ] Item components: ItemCard, ItemList, ItemForm
- [ ] Notification component
- [ ] Welcome/onboarding screen (3-slide carousel)
- [ ] Sign-in screen
- [ ] Sign-up screen
- [ ] Bottom tab layout
- [ ] Home feed screen
- [ ] Post item screen
- [ ] Explore/search screen
- [ ] Claims screen
- [ ] Profile screen
- [ ] Item detail screen
- [ ] Claim submission screen
- [ ] Notifications screen

## Phase 5: Edge Functions
- [ ] `supabase/functions/match-items/index.ts`
- [ ] `supabase/functions/clerk-webhook/index.ts`

## Phase 6: Docs & Config
- [ ] `mobile/.env.example`
- [ ] `admin/.env.example`
- [ ] `README.md` (setup guide)
