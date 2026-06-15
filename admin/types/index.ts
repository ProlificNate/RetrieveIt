export type ItemType = "lost" | "found"
export type ItemStatus = "pending_review" | "active" | "resolved" | "rejected"
export type ClaimStatus = "pending" | "approved" | "rejected"
export type UserRole = "user" | "admin"
export type NotificationType = "claim_received" | "claim_approved" | "claim_rejected" | "item_approved" | "item_rejected" | "match_found"
export type MatchStatus = "pending" | "confirmed" | "dismissed"
export type Category = "Electronics" | "Keys" | "Clothing" | "Bags" | "Documents" | "Jewelry" | "Accessories" | "Sports" | "Books" | "Other"
export const CATEGORIES: Category[] = ["Electronics","Keys","Clothing","Bags","Documents","Jewelry","Accessories","Sports","Books","Other"]

export interface User { id: string; email: string; full_name: string | null; avatar_url: string | null; role: UserRole; is_suspended: boolean; created_at: string }
export interface Item { id: string; user_id: string; type: ItemType; title: string; description: string | null; category: Category; location: string; latitude?: number | null; longitude?: number | null; date_occurred: string; image_url?: string | null; status: ItemStatus; is_approved: boolean; created_at: string; updated_at: string; users?: Pick<User, "full_name" | "avatar_url" | "email"> }
export interface Claim { id: string; item_id: string; claimant_id: string; message: string | null; status: ClaimStatus; admin_note?: string | null; created_at: string; updated_at: string; items?: Pick<Item, "title" | "image_url" | "type" | "location">; users?: Pick<User, "full_name" | "avatar_url" | "email"> }
export interface Notification { id: string; user_id: string; type: NotificationType; title: string; body: string | null; item_id?: string | null; claim_id?: string | null; is_read: boolean; created_at: string }
export interface Match { id: string; lost_item_id: string; found_item_id: string; score: number; status: MatchStatus; created_at: string; lost_item?: Item; found_item?: Item }
export interface DashboardStats { total_users: number; total_lost: number; total_found: number; total_resolved: number; pending_claims: number; pending_items: number }
export interface MonthlyStats { month: string; lost_count: number; found_count: number; resolved_count: number }
