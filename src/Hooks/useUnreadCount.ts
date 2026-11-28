import { useQuery } from "@tanstack/react-query";
import {
  extractUnreadCount,
  fetchUnreadCount,
  unreadKey,
} from "../Logic/notifications";

export default function useUnreadCount(enabled: boolean) {
  return useQuery({
    queryKey: unreadKey,
    queryFn: fetchUnreadCount,
    select: extractUnreadCount,
    enabled,
    refetchInterval: 60_000,
  });
}
