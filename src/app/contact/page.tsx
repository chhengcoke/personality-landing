import type { Metadata } from "next";
import { PageBackdrop } from "@/components/PageBackdrop";
import { ContactFooter } from "@/components/ContactFooter";

export const metadata: Metadata = {
  title: "Contact — Solaris",
  description:
    "Start a thoughtful conversation, coffee chat, or creative collaboration.",
};

export default function ContactPage() {
  return (
    <PageBackdrop>
      <ContactFooter />
    </PageBackdrop>
  );
}
