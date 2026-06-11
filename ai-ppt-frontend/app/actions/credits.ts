"use server";

import { supabase } from "../lib/supabase";

const MAX_CREDITS = 5;
const REFILL_AMOUNT = 2;
const REFILL_INTERVAL_MS =
  10 * 60 * 1000;

export async function getOrRefreshCredits(
  userId: string,
) {
  const { data, error } =
    await supabase
      .from("user_credits")
      .select("*")
      .eq("user_id", userId)
      .maybeSingle();

  if (error) {
    throw new Error(
      "Failed to fetch credits",
    );
  }

  // NEW USER
  if (!data) {
    const {
      data: inserted,
    } = await supabase
      .from("user_credits")
      .insert([
        {
          user_id: userId,
          credits: 5,
          last_refill: null,
        },
      ])
      .select()
      .single();

    return inserted;
  }

  // ONLY refill if credits = 0
  if (
    data.credits > 0
  ) {
    return data;
  }

  // no timer started
  if (
    !data.last_refill
  ) {
    return data;
  }

  const now =
    Date.now();

  const last =
    new Date(
      data.last_refill,
    ).getTime();

  const elapsed =
    now - last;

  if (
    elapsed <
    REFILL_INTERVAL_MS
  ) {
    return data;
  }

  const {
    data: updated,
  } = await supabase
    .from("user_credits")
    .update({
      credits:
        REFILL_AMOUNT,
      last_refill: null,
    })
    .eq("user_id", userId)
    .select()
    .single();

  return updated;
}

export async function consumeCredit(
  userId: string,
) {
  const { data } =
    await supabase
      .from("user_credits")
      .select("*")
      .eq("user_id", userId)
      .single();

  if (!data) {
    throw new Error(
      "Credits not found",
    );
  }

  if (
    data.credits <= 0
  ) {
    throw new Error(
      "No credits left",
    );
  }

  const newCredits =
    data.credits - 1;

  const {
    data: updated,
  } = await supabase
    .from("user_credits")
    .update({
      credits:
        newCredits,

      // start timer ONLY at zero
      last_refill:
        newCredits === 0
          ? new Date().toISOString()
          : null,
    })
    .eq("user_id", userId)
    .select()
    .single();

  return updated;
}