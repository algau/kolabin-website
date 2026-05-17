import { revalidateTag } from "next/cache";
import { type NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const secret = request.nextUrl.searchParams.get("secret");

  if (secret !== process.env.SANITY_REVALIDATE_SECRET) {
    return NextResponse.json({ message: "Invalid secret" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const { _type } = body;

    const profile = "default";
    if (_type) {
      revalidateTag(_type, profile);
    } else {
      const tags = ["siteSettings", "service", "caseStudy", "blogPost", "teamMember", "pricingTier", "faqEntry"];
      tags.forEach((tag) => revalidateTag(tag, profile));
    }

    return NextResponse.json({ revalidated: true, now: Date.now() }, { status: 200 });
  } catch {
    return NextResponse.json({ message: "Error revalidating" }, { status: 500 });
  }
}
