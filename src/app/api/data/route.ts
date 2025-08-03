import { getMockData } from "@/lib/mock-data";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    // In a real app, you'd fetch this from a database
    const data = getMockData();
    return NextResponse.json(data);
  } catch (error) {
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}