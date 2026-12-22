import { site } from "@/content/site";

/** The email address, allowed to wrap only before the @. */
export function EmailText() {
  const [user, domain] = site.email.split("@");
  return (
    <>
      {user}
      <wbr />@{domain}
    </>
  );
}
