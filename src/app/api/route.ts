// src/app/api/orders/route.ts
import { NextResponse } from "next/server";
import { Client } from "@upstash/qstash";
import { getEmailDelay } from "@/lib/queue";

const qstash = new Client({ token: process.env.QSTASH_TOKEN! });

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // 1. Get the staggered delay from the Traffic Controller (Redis)
    const delayInSeconds = await getEmailDelay();

    console.log(
      `[TRAFFIC CONTROLLER] User: ${body.customerEmail} | Delay assigned: ${delayInSeconds}s`,
    );

    // 2. Hand the email task off to QStash
    // QStash will wait exactly 'delayInSeconds' before hitting /api/send-email
    const res = await qstash.publishJSON({
      url: `${process.env.NEXT_PUBLIC_BASE_URL}/api/send-email`,
      body: body,
      delay: delayInSeconds, // QStash accepts a number of seconds or string formats like "10s", "5m", etc.
    });

    console.log("QStash Response:", res);

    return NextResponse.json(
      { message: "Order placed and successfully queued!" },
      { status: 200 },
    );
  } catch (error) {
    console.error("Error queuing order:", error);
    return NextResponse.json(
      { error: "Failed to queue order" },
      { status: 500 },
    );
  }
}
