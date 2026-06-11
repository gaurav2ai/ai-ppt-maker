"use server";

import { supabase } from "../lib/supabase";

export async function savePresentation(data: {
  userId: string;
  title: string;
  slides: any[];
}) {
  const { data: inserted, error } =
    await supabase
      .from("presentations")
      .insert([
        {
          user_id: data.userId,
          title: data.title,
          slides: data.slides,
        },
      ])
      .select()
      .single();

  if (error) {
    console.log(error);
    throw new Error(
      "Failed to save presentation",
    );
  }

  return inserted;
}