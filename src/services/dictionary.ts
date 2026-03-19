import type { Vocabulary } from "@/types";
import { createServerSupabaseClient } from "@/lib/supabase-server";

export async function getWordsByCategory(
  category: string,
  limit = 20
): Promise<Vocabulary[]> {
  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase
    .from("vocabulary")
    .select("*")
    .eq("category", category)
    .order("difficulty_level", { ascending: true })
    .limit(limit);

  if (error) throw new Error(error.message);
  return data ?? [];
}

export async function getWordById(id: string): Promise<Vocabulary | null> {
  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase
    .from("vocabulary")
    .select("*")
    .eq("id", id)
    .single();

  if (error) return null;
  return data;
}

export async function searchWords(query: string): Promise<Vocabulary[]> {
  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase
    .from("vocabulary")
    .select("*")
    .or(`es_word.ilike.%${query}%,tr_translation.ilike.%${query}%`)
    .limit(10);

  if (error) throw new Error(error.message);
  return data ?? [];
}
