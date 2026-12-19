import type { Metadata } from "next";
import { LegalPage } from "@/components/pages/legal-page";
import { YourDataBody } from "@/content/legal/your-data";

export const metadata: Metadata = {
  title: "Export, backup and privacy",
  description: "Export your whole ZeroPoint log free as CSV and JSON. What backs up, who can see it, and how to save your photos and videos.",
  alternates: { canonical: "/your-data" },
};

export default function Page() {
  return (
    <LegalPage>
      <YourDataBody />
    </LegalPage>
  );
}
