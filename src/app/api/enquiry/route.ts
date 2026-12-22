import { NextResponse } from "next/server";
import { mkdir, appendFile } from "node:fs/promises";
import path from "node:path";

interface EnquiryPayload {
  fullName?: string;
  companyName?: string;
  phone?: string;
  email?: string;
  productCategory?: string;
  requiredGrade?: string;
  dimensions?: string;
  quantity?: string;
  message?: string;
  website?: string; // honeypot
  source?: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as EnquiryPayload;

    // Honeypot spam check
    if (body.website && body.website.trim().length > 0) {
      return NextResponse.json(
        { ok: false, error: "Invalid submission." },
        { status: 400 }
      );
    }

    const fullName = (body.fullName ?? "").trim();
    const companyName = (body.companyName ?? "").trim();
    const phone = (body.phone ?? "").trim();
    const email = (body.email ?? "").trim();
    const productCategory = (body.productCategory ?? "").trim();
    const requiredGrade = (body.requiredGrade ?? "").trim();
    const dimensions = (body.dimensions ?? "").trim();
    const quantity = (body.quantity ?? "").trim();
    const message = (body.message ?? "").trim();
    const source = body.source === "product" ? "product" : "contact";

    if (fullName.length < 2) {
      return NextResponse.json(
        { ok: false, error: "Please provide your full name." },
        { status: 400 }
      );
    }
    if (!/^[+\d\s()-]{7,20}$/.test(phone)) {
      return NextResponse.json(
        { ok: false, error: "Please provide a valid phone number." },
        { status: 400 }
      );
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { ok: false, error: "Please provide a valid email address." },
        { status: 400 }
      );
    }
    if (!productCategory) {
      return NextResponse.json(
        { ok: false, error: "Please select a product category." },
        { status: 400 }
      );
    }
    if (source === "contact" && !message) {
      return NextResponse.json(
        { ok: false, error: "Please enter your requirements or message." },
        { status: 400 }
      );
    }

    const now = new Date();
    const datePart = now.toISOString().slice(0, 10).replace(/-/g, "");
    const randomPart = Math.random().toString(36).substring(2, 6).toUpperCase();
    const referenceId = `SS-${datePart}-${randomPart}`;

    const record = {
      referenceId,
      receivedAt: now.toISOString(),
      source,
      fullName,
      companyName,
      phone,
      email,
      productCategory,
      requiredGrade,
      dimensions,
      quantity,
      message,
    };

    const dataDir = path.join(process.cwd(), ".data");
    await mkdir(dataDir, { recursive: true });
    await appendFile(
      path.join(dataDir, "enquiries.ndjson"),
      JSON.stringify(record) + "\n",
      "utf8"
    );

    return NextResponse.json({
      ok: true,
      referenceId,
      message:
        "Thank you. Your business enquiry has been recorded by Shree Steels. Our team will contact you shortly.",
    });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error:
          "We could not process your request right now. Please call +91 98652 81767 or email shreesteelscbe62@gmail.com.",
      },
      { status: 500 }
    );
  }
}
