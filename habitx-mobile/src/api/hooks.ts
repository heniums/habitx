import { useQuery } from "@tanstack/react-query";
import { listHabits } from "./client";

export function useHabits() {
  return useQuery({ queryKey: ['habits'], queryFn: listHabits })
}
