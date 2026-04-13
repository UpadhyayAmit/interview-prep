import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { language_id, source_code, stdin } = await req.json();

    const url = "https://judge0-ce.p.rapidapi.com/submissions?base64_encoded=false&wait=true";
    const options = {
      method: "POST",
      headers: {
        "x-rapidapi-key": process.env.JUDGE0_API_KEY || "",
        "x-rapidapi-host": "judge0-ce.p.rapidapi.com",
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ language_id, source_code, stdin })
    };

    const response = await fetch(url, options);
    const result = await response.json();

    return NextResponse.json(result);
  } catch (error) {
    console.error("Judge0 API Error:", error);
    return NextResponse.json({ error: "Failed to execute code" }, { status: 500 });
  }
}
