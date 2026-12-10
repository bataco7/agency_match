import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function GET(req: NextRequest) {
  const weekOffset =
    Number(req.nextUrl.searchParams.get("weekOffset") ?? 0);

  const end = new Date();
  end.setDate(end.getDate() - weekOffset * 7);

  const start = new Date(end);
  start.setDate(start.getDate() - 6);

  const { data } = await supabase
    .from("diagnosis_log")
    .select("created_at")
    .gte("created_at", start.toISOString())
    .lte("created_at", end.toISOString());

  const counts: Record<string, number> = {};

  for (let i = 0; i < 7; i++) {
    const d = new Date(start);
    d.setDate(start.getDate() + i);

    const key = d.toISOString().split("T")[0];

    counts[key] = 0;
  }

  data?.forEach((row) => {
    const day = row.created_at.split("T")[0];

    if (counts[day] !== undefined) {
      counts[day]++;
    }
  });

  return NextResponse.json(
    Object.entries(counts).map(([date, count]) => ({
      date,
      count,
    }))
  );
}