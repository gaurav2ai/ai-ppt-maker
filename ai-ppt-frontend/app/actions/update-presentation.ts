"use server";

import {
  supabase,
} from "@/app/lib/supabase";

export async function
updatePresentation(
  id: string,

  slides: any[],

  title: string,
) {

  const {
    error,
  } = await supabase
    .from(
      "presentations",
    )
    .update({
      slides,
      title,
    })
    .eq(
      "id",
      id,
    );

  if (error) {

    console.log(
      error,
    );

    return false;
  }

  return true;
}