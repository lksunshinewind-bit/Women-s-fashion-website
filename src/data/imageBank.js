// Curated real photo URLs (Unsplash), sourced via web search.
import bank from "../../image-bank.json";

export const imageBank = bank;

export function pick(pool, index) {
  if (!pool || pool.length === 0) return "";
  return pool[((index % pool.length) + pool.length) % pool.length];
}
