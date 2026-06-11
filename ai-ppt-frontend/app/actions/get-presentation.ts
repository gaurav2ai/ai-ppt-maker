"use server";

import {
  supabase,
} from "@/app/lib/supabase";

export async function
getPresentation(
  id: string,
) {
  if (!id) {
    return null;
  }

  const {
    data,
    error,
  } = await supabase
    .from(
      "presentations",
    )
    .select("*")
    .eq(
      "id",
      id,
    )
    .maybeSingle();

  if (error) {
    console.error(
      "GET PRESENTATION ERROR:",
      error,
    );

    throw new Error(
      "Failed to fetch presentation",
    );
  }

  return data;
}