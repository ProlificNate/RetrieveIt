-- ═══════════════════════════════════════════════════════════════
--  RetrieveIt — Seed Mock Data
--  Run this in the Supabase SQL Editor to populate the database
--  with users and items for the feed!
-- ═══════════════════════════════════════════════════════════════


-- 1. Insert 2 Mock Users (Using mock Clerk IDs so they don't conflict with real ones)
INSERT INTO public.users (id, email, full_name, avatar_url, role)
VALUES 
  ('mock_user_apple', 'jane.mock@retrieveit.com', 'Jane Mock', 'https://ui-avatars.com/api/?name=Jane+Mock&background=0D8ABC&color=fff', 'user'),
  ('mock_user_banana', 'john.doe@retrieveit.com', 'John Doe', 'https://ui-avatars.com/api/?name=John+Doe&background=FFA500&color=fff', 'user')
ON CONFLICT (id) DO NOTHING;

-- 2. Insert Mock Items
-- We bypass RLS by running this in the SQL Editor (which executes as the postgres superuser)

INSERT INTO public.items (
  id, user_id, type, title, description, category, location, date_occurred, image_url, status, is_approved
)
VALUES
  -- 🛍️ FOUND ITEM (Approved & Active)
  (
    'mock_item_1', 'mock_user_apple', 'found', 
    'Found iPhone 14 Pro - Black Case', 
    'Found this iPhone on the second floor near the water fountain. It has a cracked screen protector and a black silicone case.', 
    'Electronics', 'Main Library, 2nd Floor', '2025-01-14', 
    'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?q=80&w=800&auto=format&fit=crop', 
    'active', true
  ),

  -- 🎒 LOST ITEM (Approved & Active)
  (
    'mock_item_2', 'mock_user_banana', 'lost', 
    'Navy Blue North Face Backpack', 
    'Left my backpack under the table in the cafeteria. Has my laptop and notebook inside. Please let me know if you saw it!', 
    'Bags', 'Campus Cafeteria', '2025-01-15', 
    'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=800&auto=format&fit=crop', 
    'active', true
  ),

  -- 🔑 FOUND ITEM (Approved & Active)
  (
    'mock_item_3', 'mock_user_apple', 'found', 
    'Honda Car Keys with Gym Tag', 
    'Found a set of Honda car keys hanging on the fence near the basketball courts. Left them at the front desk.', 
    'Keys', 'Basketball Courts / Front Desk', '2025-01-16', 
    'https://images.unsplash.com/photo-1582139329536-e7284fece509?q=80&w=800&auto=format&fit=crop', 
    'active', true
  ),

  -- 💍 LOST ITEM (Approved & Active)
  (
    'mock_item_4', 'mock_user_banana', 'lost', 
    'Silver Chain Necklace', 
    'Lost a thin silver chain necklace. It means a lot to me. Might have dropped it near the entrance.', 
    'Jewelry', 'North Entrance Building A', '2025-01-18', 
    'https://images.unsplash.com/photo-1599643478524-fb66f70d00f8?q=80&w=800&auto=format&fit=crop', 
    'active', true
  ),

  -- 🕶️ LOST ITEM (Still Pending Review)
  (
    'mock_item_5', 'mock_user_apple', 'lost', 
    'Ray-Ban Sunglasses', 
    'Black wayfarer sunglasses left on a bench outside.', 
    'Accessories', 'Park Bench near statue', '2025-01-20', 
    'https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=800&auto=format&fit=crop', 
    'pending_review', false
  ),

  -- 📚 FOUND ITEM (Approved & Active)
  (
    'mock_item_6', 'mock_user_banana', 'found', 
    'Calculus Textbook (Stewart)', 
    'Found an abandoned calculus textbook. I gave it to the professor''s assistant in the math department.', 
    'Books', 'Math Department Office', '2025-01-19', 
    'https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=800&auto=format&fit=crop', 
    'active', true
  )
ON CONFLICT (id) DO NOTHING;

-- 3. Insert Mock Claims
INSERT INTO public.claims (
  id, item_id, claimant_id, message, status, admin_note
)
VALUES
  (
    'mock_claim_1', 'mock_item_1', 'mock_user_banana',
    'This is my iPhone! The crack on the screen protector perfectly matches the one I dropped yesterday.',
    'pending', null
  ),
  (
    'mock_claim_2', 'mock_item_6', 'mock_user_apple',
    'I left my Calculus textbook right there! It has my name written on the inside cover in blue ink.',
    'pending', null
  )
ON CONFLICT (id) DO NOTHING;

-- 4. Insert Mock Matches
INSERT INTO public.matches (
  id, lost_item_id, found_item_id, score, status
)
VALUES
  (
    'mock_match_1', 'mock_item_2', 'mock_item_6', 0.85, 'pending'
  )
ON CONFLICT (id) DO NOTHING;

-- 5. Insert Mock Notifications
INSERT INTO public.notifications (
  id, user_id, type, title, body, item_id, claim_id, is_read
)
VALUES
  (
    'mock_notify_1', 'mock_user_banana', 'match_found', 
    'Potential Match Found!', 'We found a potential match for your lost Navy Blue North Face Backpack.',
    'mock_item_2', null, false
  ),
  (
    'mock_notify_2', 'mock_user_apple', 'item_approved', 
    'Item Approved', 'Your reported found item "iPhone 14 Pro - Black Case" has been approved and is now active.',
    'mock_item_1', null, true
  )
ON CONFLICT (id) DO NOTHING;
