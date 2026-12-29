"use client";
import { Button } from "@/components/ui/button";
import { getOS } from "@/lib/utils";
import { User } from "@supabase/supabase-js";
import { ArrowDownToLine } from "lucide-react";
import DownloadFeedbackForm from "./download-feedback-form";
import { useDownload } from "@/hooks/useDownload";

export default function DownloadButton({ user }: { user: User | null }) {
  const {
    handleDownload,
    showFeedback,
    setShowFeedback,
    handleFeedbackSubmit,
  } = useDownload();

  const handleClick = async () => {
    const os = await getOS();
    handleDownload(os.download);
  };

  return (
    <>
      <Button
        className="h-8 rounded-full bg-foreground px-4 text-sm font-normal text-background hover:bg-ink-soft"
        onClick={handleClick}
      >
        {user ? <ArrowDownToLine /> : "Download for free"}
      </Button>

      <DownloadFeedbackForm
        isOpen={showFeedback}
        onClose={() => setShowFeedback(false)}
        onSubmit={handleFeedbackSubmit}
      />
    </>
  );
}
