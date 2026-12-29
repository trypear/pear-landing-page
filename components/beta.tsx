"use client";

import Footer from "@/components/footer";
import CTA from "./cta";
import { Button } from "./ui/button";
import { User } from "@supabase/supabase-js";

interface BetaProps {
  user: User | null;
}

const Beta: React.FC<BetaProps> = ({ user }) => {
  return (
    <>
      <div className="w-full px-6">
        <section className="mx-auto mb-[68px] mt-[122px] flex max-w-[1049px] flex-col">
          <div className="mb-16 flex flex-col gap-5">
            <h1 className="text-[44px] font-semibold text-foreground">
              Download Cortex Beta Version
            </h1>
            <p className="text-xl text-ink-secondary">
              Try out the latest beta version of Cortex and tell us what you
              think at
              <a
                className="underline"
                href="mailto:Coumbassaabdoulaye98@gmail.com"
              >
                Coumbassaabdoulaye98@gmail.com
              </a>
              .
            </p>
          </div>

          <div className="flex w-full gap-6">
            <div className="flex w-full flex-col items-center space-y-2">
              <Button
                className="w-full bg-foreground px-3 py-2 font-semibold text-primary-foreground hover:bg-foreground/90"
                onClick={() =>
                  (window.location.href =
                    "https://drive.google.com/drive/folders/1kQjtQkg8fScj-pFvVdUT1X9Bky41Kkl_?usp=sharing")
                }
              >
                MacOS (Silicon)
              </Button>
              <div className="text-sm text-ink-secondary">
                v2.0.0-beta (May 14th, 2025)
              </div>
            </div>

            <div className="flex w-full flex-col items-center space-y-2">
              <Button
                className="w-full bg-foreground px-3 py-2 font-semibold text-primary-foreground hover:bg-foreground/90"
                onClick={() =>
                  (window.location.href =
                    "https://drive.google.com/drive/folders/1n74VC3FWArMf6Td9sf0wEVzb1jMBpim_?usp=drive_link")
                }
              >
                Windows
              </Button>
              <div className="text-sm text-ink-secondary">
                v2.0.0-beta (May 14th, 2025)
              </div>
            </div>
          </div>
        </section>
      </div>
      <CTA />
      <Footer />
    </>
  );
};

export default Beta;
