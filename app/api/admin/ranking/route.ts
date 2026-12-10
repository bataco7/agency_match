import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function GET(req: NextRequest) {
  const version =
    req.nextUrl.searchParams.get("version");

  let query = supabase
    .from("diagnosis_log")
    .select("top_agency");

  if (version) {
    query = query.eq("version", version);
  }

  const { data } = await query;

  const map: Record<string, number> = {};

  data?.forEach((row) => {
    map[row.top_agency] =
      (map[row.top_agency] ?? 0) + 1;
  });

  const ranking = Object.entries(map)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .map(([agency, count]) => ({
      agency,
      count,
    }));

  return NextResponse.json(ranking);
}