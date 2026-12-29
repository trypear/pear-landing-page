import BetaPage from "@/components/beta";
import { constructMetadata } from "@/lib/utils";
import { Metadata } from "next/types";
import { createClient } from "@/utils/supabase/server";

export const metadata: Metadata = constructMetadata({
  title: "Download the Cortex beta",
  description:
    "Download the Cortex beta for Windows, macOS and Linux and try upcoming AI features before their stable release.",
  canonical: "/beta",
});

export default async function Beta() {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  return (
    <>
      <BetaPage user={user} />
    </>
  );
}
