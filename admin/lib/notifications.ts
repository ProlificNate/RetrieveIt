import { supabaseAdmin } from './supabase';
import { resend, FROM_EMAIL } from './resend';
import { Expo } from 'expo-server-sdk';
import React from 'react';
import ItemApprovedEmail from '../emails/ItemApprovedEmail';
import ClaimReceivedEmail from '../emails/ClaimReceivedEmail';
import ClaimApprovedEmail from '../emails/ClaimApprovedEmail';
import ClaimRejectedEmail from '../emails/ClaimRejectedEmail';
import MatchFoundEmail from '../emails/MatchFoundEmail';
import ItemRejectedEmail from '../emails/ItemRejectedEmail';

const expo = new Expo();

export type NotificationType = 
  | 'claim_received' 
  | 'claim_approved' 
  | 'claim_rejected'
  | 'item_approved' 
  | 'item_rejected' 
  | 'match_found';

interface DispatchOptions {
  userId: string;
  type: NotificationType;
  title: string;
  body: string;
  itemId?: string;
  claimId?: string;
  itemTitle?: string;
}

export async function dispatchNotification({
  userId, type, title, body, itemId, claimId, itemTitle
}: DispatchOptions) {
  // 1. Insert into DB (for in-app history)
  const { error: dbError } = await supabaseAdmin.from('notifications').insert({
    user_id: userId,
    type,
    title,
    body,
    item_id: itemId,
    claim_id: claimId,
  });

  if (dbError) {
    console.error('[Notification] ❌ Failed to insert into DB:', dbError);
    // We continue anyway to try and send the email, but at least we log the error.
  }

  // 2. Fetch User to get Email & Push Token
  const { data: user } = await supabaseAdmin.from('users').select('email, full_name, push_token').eq('id', userId).single();
  
  if (!user) return;

  const userName = user.full_name || 'RetrieveIt User';
  const itemName = itemTitle || 'your item';

  // 3. Send Push Notification if token exists
  if (user.push_token && Expo.isExpoPushToken(user.push_token)) {
    try {
      await expo.sendPushNotificationsAsync([{
        to: user.push_token,
        sound: 'default',
        title: title,
        body: body,
        data: { url: itemId ? `/item/${itemId}` : '/notifications' },
      }]);
      console.log(`[PushNotification] Sent to ${user.push_token}`);
    } catch (pushError) {
      console.error('[PushNotification] Failed to send push:', pushError);
    }
  }

  // 4. Render correct email template
  if (!user.email) return;

  let emailComponent: React.ReactElement | null = null;
  
  switch (type) {
    case 'item_approved':
      emailComponent = ItemApprovedEmail({ userName, itemTitle: itemName }) as any;
      break;
    case 'item_rejected':
      emailComponent = ItemRejectedEmail({ userName, itemTitle: itemName }) as any;
      break;
    case 'claim_received':
      emailComponent = ClaimReceivedEmail({ claimantName: userName, itemTitle: itemName }) as any;
      break;
    case 'claim_approved':
      emailComponent = ClaimApprovedEmail({ claimantName: userName, itemTitle: itemName }) as any;
      break;
    case 'claim_rejected':
      emailComponent = ClaimRejectedEmail({ claimantName: userName, itemTitle: itemName }) as any;
      break;
    case 'match_found':
      emailComponent = MatchFoundEmail({ userName, itemTitle: itemName }) as any;
      break;
  }

  // 5. Send email via Resend if template exists
  if (emailComponent) {
    try {
      await resend.emails.send({
        from: `RetrieveIt <${FROM_EMAIL}>`,
        to: [user.email],
        subject: title,
        react: emailComponent,
      });
    } catch (e) {
      console.error('Failed to send Resend notification email:', e);
    }
  }
}
