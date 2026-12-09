import { NextResponse } from "next/server"

// Round 120M (item 2): there is no newsletter or sign-up today. This route used to answer
// "Successfully subscribed" even when nothing was stored (the database step failed silently), and no
// page on the site calls it any more. It now says plainly that sign-up is not open and stores nothing.
// The earlier version is in git history (before Round 120M) for the day a real sign-up exists.
const BODY = {
  success: false,
  error: "Sign-up is not open. Nothing was stored.",
  follow: "https://github.com/delentia-labs/Delentia-OS",
}

export async function POST() {
  return NextResponse.json(BODY, { status: 410 })
}
