import type { Metadata } from "next";

import ErrorScreen from "../components/ErrorScreen";

export const metadata: Metadata = {
  title: "Access denied — 403 | Ezra Odyn",
  description: "This area is restricted.",
  robots: { index: false, follow: false },
};

export default function ForbiddenPage() {
  return (
    <ErrorScreen
      code="403"
      label="ACCESS_DENIED"
      title="This door is locked."
      body="You are signed in, or you are not — either way this area is not yours to open. Access is scoped by role, and this request did not carry the right one."
      detail="If you believe you should have access, ask the account owner to grant it, or report the block with the route you were trying to reach."
      status="403 FORBIDDEN"
    />
  );
}
