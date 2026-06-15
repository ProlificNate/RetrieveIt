import { useEffect, useState } from "react";
import { useUser, useAuth } from "@clerk/clerk-expo";
import { createClerkSupabaseClient } from "../lib/supabase";

export function useUnreadNotificationCount() {
  const { user } = useUser();
  const { getToken } = useAuth();
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!user) return;
    let sub: any;

    async function fetchAndSubscribe() {
      const token = await getToken({ template: "supabase" });
      const supabase = createClerkSupabaseClient(token);

      // Initial fetch
      const { count: initial } = await supabase
        .from("notifications")
        .select("*", { count: "exact", head: true })
        .eq("user_id", user!.id)
        .eq("is_read", false);

      setCount(initial ?? 0);

      // Realtime subscription for new notifications
      sub = supabase
        .channel("notifications-count")
        .on(
          "postgres_changes",
          {
            event: "*",
            schema: "public",
            table: "notifications",
            filter: `user_id=eq.${user!.id}`,
          },
          () => fetchAndSubscribe()
        )
        .subscribe();
    }

    fetchAndSubscribe();
    return () => { sub?.unsubscribe(); };
  }, [user?.id]);

  return count;
}
