import { InvitationEnvelope } from "@/components/envelope/invitation-envelope";
import { Invite } from "@/components/invite/invite";

export default function Home() {
  return (
    <>
      <InvitationEnvelope />
      <Invite />
    </>
  );
}
