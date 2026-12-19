import type { Metadata } from "next";
import { Vote } from "@/components/vote/vote";
import { voteCopy } from "@/content/vote";

// Reached only by a link we send, so it stays out of search. It doesn't say
// what the app does, name it or show its App Store banner: the first question
// asks people to guess from one screenshot.
export const metadata: Metadata = {
  title: { absolute: voteCopy.title },
  description: voteCopy.description,
  robots: { index: false, follow: false },
  itunes: null,
  openGraph: { type: "website", title: voteCopy.title, description: voteCopy.description, url: "/vote", images: [] },
  twitter: { card: "summary", title: voteCopy.title, description: voteCopy.description, images: [] },
};

export default function VotePage() {
  return (
    <main id="main">
      <Vote />
      <noscript><p style={{ padding: 24 }}>This vote needs JavaScript turned on.</p></noscript>
    </main>
  );
}
