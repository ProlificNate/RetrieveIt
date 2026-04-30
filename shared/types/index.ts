// ─────────────────────────────────────────────
//  RetrieveIt — Shared TypeScript Types
// ─────────────────────────────────────────────

// ── Enums / Union Types ───────────────────────

export type ItemType = 'lost' | 'found'

export type ItemStatus = 'pending_review' | 'active' | 'resolved' | 'rejected'

export type ClaimStatus = 'pending' | 'approved' | 'rejected'

export type UserRole = 'user' | 'admin'

export type NotificationType =
  | 'claim_received'
  | 'claim_approved'
  | 'claim_rejected'
  | 'item_approved'
  | 'item_rejected'
  | 'match_found'

export type MatchStatus = 'pending' | 'confirmed' | 'dismissed'

export type Category =
  | 'Electronics'
  | 'Keys'
  | 'Clothing'
  | 'Bags'
  | 'Documents'
  | 'Jewelry'
  | 'Accessories'
  | 'Sports'
  | 'Books'
  | 'Other'

export const CATEGORIES: Category[] = [
  'Electronics',
  'Keys',
  'Clothing',
  'Bags',
  'Documents',
  'Jewelry',
  'Accessories',
  'Sports',
  'Books',
  'Other',
]

// ── Core Entities ─────────────────────────────

export interface User {
  id: string
  email: string
  full_name: string | null
  avatar_url: string | null
  role: UserRole
  is_suspended: boolean
  created_at: string
}

export interface Item {
  id: string
  user_id: string
  type: ItemType
  title: string
  description: string | null
  category: Category
  location: string
  latitude?: number | null
  longitude?: number | null
  date_occurred: string
  image_url?: string | null
  status: ItemStatus
  is_approved: boolean
  created_at: string
  updated_at: string
  // Joined fields
  users?: Pick<User, 'full_name' | 'avatar_url' | 'email'>
}

export interface Claim {
  id: string
  item_id: string
  claimant_id: string
  message: string | null
  status: ClaimStatus
  admin_note?: string | null
  created_at: string
  updated_at: string
  // Joined fields
  items?: Pick<Item, 'title' | 'image_url' | 'type' | 'location'>
  users?: Pick<User, 'full_name' | 'avatar_url' | 'email'>
}

export interface Notification {
  id: string
  user_id: string
  type: NotificationType
  title: string
  body: string | null
  item_id?: string | null
  claim_id?: string | null
  is_read: boolean
  created_at: string
}

export interface Match {
  id: string
  lost_item_id: string
  found_item_id: string
  score: number
  status: MatchStatus
  created_at: string
  // Joined fields
  lost_item?: Item
  found_item?: Item
}

// ── DTOs (Data Transfer Objects) ─────────────

export interface CreateItemDTO {
  type: ItemType
  title: string
  description?: string
  category: Category
  location: string
  latitude?: number
  longitude?: number
  date_occurred: string
  image_url?: string
}

export interface UpdateItemDTO extends Partial<CreateItemDTO> {}

export interface CreateClaimDTO {
  item_id: string
  message: string
  proof_image_url?: string
}

export interface UpdateClaimStatusDTO {
  status: ClaimStatus
  admin_note?: string
}

// ── Filter Types ──────────────────────────────

export interface ItemFilters {
  type?: ItemType | 'all'
  category?: Category | null
  status?: ItemStatus | null
  location?: string | null
  search?: string | null
  date_from?: string | null
  date_to?: string | null
  sort?: 'newest' | 'oldest' | 'nearest'
  page?: number
  limit?: number
}

export interface ClaimFilters {
  status?: ClaimStatus | null
  item_id?: string | null
  claimant_id?: string | null
  page?: number
  limit?: number
}

export interface UserFilters {
  role?: UserRole | null
  is_suspended?: boolean | null
  search?: string | null
  page?: number
  limit?: number
}

// ── Analytics Types ───────────────────────────

export interface MonthlyStats {
  month: string       // e.g., "2024-01"
  lost_count: number
  found_count: number
  resolved_count: number
}

export interface DashboardStats {
  total_users: number
  total_lost: number
  total_found: number
  total_resolved: number
  pending_claims: number
  pending_items: number
}

export interface CategoryBreakdown {
  category: Category
  count: number
  percentage: number
}

// ── Clerk Metadata ────────────────────────────

export interface ClerkPublicMetadata {
  role: UserRole
  supabaseUserId?: string
}

// ── API Response Wrappers ─────────────────────

export interface PaginatedResponse<T> {
  data: T[]
  count: number
  page: number
  limit: number
  total_pages: number
}

export interface ApiResponse<T> {
  data: T | null
  error: string | null
  success: boolean
}
