"use server";

import {
  supabase,
} from "@/app/lib/supabase";

export async function
getPresentations(
  userId: string,
) {

  const {
    data,
    error,
  } = await supabase
    .from(
      "presentations",
    )
    .select("*")
    .eq(
      "user_id",
      userId,
    )
    .order(
      "created_at",
      {
        ascending: false,
      },
    );

  if (error) {

    console.log(
      error,
    );

    return [];
  }

  return data;
}