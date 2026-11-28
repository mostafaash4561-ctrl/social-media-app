import { useQuery } from "@tanstack/react-query";
import api from "../Logic/api";
import type { UserProfile } from "../Types/userProfile";

export default function useMyProfile() {
  return useQuery({
    queryKey: ["getMyProfile"],
queryFn: () => api.get("/users/profile-data"),
    select: (res) => res.data?.data?.user as UserProfile | undefined,
  });
}
