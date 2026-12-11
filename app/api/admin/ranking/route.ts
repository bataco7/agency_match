import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function GET(req: NextRequest) {
  const version =
    req.nextUrl.searchParams.get("version");

  let query = supabase
    .from("diagnosis_log")
    .select("top_agency")
    .range(0, 2000);

  if (version) {
    query = query.eq("version", version);
  }

  const { data, error } = await query;

  console.log(
  "version",
  version,
  "rows",
  data?.length
  );

  if (error) {
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }

  const counts: Record<string, number> = {};

  data?.forEach((row) => {
    counts[row.top_agency] =
      (counts[row.top_agency] || 0) + 1;
  });

  const ranking = Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .map(([agency, count]) => ({
      agency,
      count,
    }));

  return NextResponse.json({
  version,
  rowCount: data?.length,
  test: "dashboard-v2"
  });
}