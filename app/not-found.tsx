import ErrorScreen from "./components/ErrorScreen";

export default function NotFound() {
  return (
    <ErrorScreen
      code="404"
      label="ROUTE_NOT_FOUND"
      title="Nothing is here."
      body="The link is broken, the page moved, or it never existed. Nothing has been lost — the work, the services and the writing are all one click away."
      detail="The server looked for this path and found no document to serve. If you followed a link from this site, that is a bug worth reporting."
      status="404 NOT FOUND"
    />
  );
}
