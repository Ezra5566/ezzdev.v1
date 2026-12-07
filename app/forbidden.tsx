import ErrorScreen from "./components/ErrorScreen";

export default function Forbidden() {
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
