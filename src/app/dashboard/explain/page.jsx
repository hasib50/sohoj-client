"use client";
import TextTool from "@/components/TextTool";
export default function Page() {
  return <TextTool title="Explain a notice or form" desc="Paste a notice, bill, message or form. You get a plain explanation, the papers you need, the dates, and a checklist." endpoint="/api/ai/explain" placeholder="Paste the notice or form text here" button="Explain it" />;
}
