"use client";
import TextTool from "@/components/TextTool";
export default function Page() {
  return <TextTool title="Simplify text" desc="Paste any hard text. Sohoj rewrites it in simple Bangla, with a short summary and hard words explained." endpoint="/api/ai/simplify" placeholder="Paste the text here" withLevel button="Make it simple" />;
}
