
const API_URL = process.env.EXPO_PUBLIC_API_URL

if (!API_URL) {
  throw new Error("EXPO_PUBLIC_API_URL isn't available")
}

type Habit = {
  id: string;
  name: string;
  color: string;
  created_at: string;
}

export async function listHabits(): Promise<Habit[]> {
  const res = await fetch(`${API_URL}/habits`)
  if (!res.ok) {
    throw new Error(`GET /habits failed: ${res.status}`);
  }
  const data = await res.json();
  return data;
}

export async function createHabit(habit: Omit<Habit, "id" | "created_at">): Promise<Habit> {
  const res = await fetch(`${API_URL}/habits`, {
    method: 'POST', headers: {
      'Content-Type': 'application/json',
    }, body: JSON.stringify(habit)
  })
  if (!res.ok) {
    throw new Error(`POST /habits failed: ${res.status}`);
  }
  return res.json();
}
