import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function GET() {
  try {
    // 今日の診断数
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const { count: todayCount } = await supabase
      .from("diagnosis_log")
      .select("*", { count: "exact", head: true })
      .gte("created_at", today.toISOString());

    // 平均処理時間
    const { data: durations } = await supabase
      .from("diagnosis_log")
      .select("duration_ms");

    const avgDuration =
      durations && durations.length > 0
        ? durations.reduce((s, d) => s + d.duration_ms, 0) /
          durations.length
        : 0;

    // 利用されているVersion一覧
    const { data: versions } = await supabase
      .from("diagnosis_log")
      .select("version");

    const uniqueVersions = [
      ...new Set(versions?.map((v) => v.version) ?? []),
    ];

    return NextResponse.json({
      todayCount: todayCount ?? 0,
      avgDuration,
      versions: uniqueVersions,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "failed" },
      { status: 500 }
    );
  }
}