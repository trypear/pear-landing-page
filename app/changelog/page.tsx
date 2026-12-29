import { Metadata } from "next";
import updates from "./changelog";
import { TimelineItem } from "./timeline";
import { constructMetadata } from "@/lib/utils";

export const metadata: Metadata = constructMetadata({
  title: "Cortex changelog",
  description:
    "Release notes for Cortex: new AI features, editor improvements and fixes shipped in each version.",
  canonical: "/changelog",
});

const ChangeLog: React.FC = () => {
  return (
    <div className="mx-auto mb-32 mt-36 min-h-screen px-10">
      <h1 className="mb-10 text-5xl font-bold text-primary-700">Change Logs</h1>
      <span className="inline-block rounded-full bg-primary-200 px-4 py-2 text-sm font-medium text-primary-900">
        Only major version updates are shown here. For the most recent update,
        please see the
        <a
          href="https://github.com/Frankenstein-Labs/cortex-code/commits"
          className="font-bold text-foreground hover:underline"
          target="_blank"
          rel="noopener noreferrer"
        >
          commit history
        </a>
        of the Cortex repository.
      </span>
      <main>
        <section>
          {/* <!-- Timeline --> */}
          {updates.map((update, index) => (
            <TimelineItem key={index} {...update} />
          ))}
        </section>
      </main>
    </div>
  );
};

export default ChangeLog;
