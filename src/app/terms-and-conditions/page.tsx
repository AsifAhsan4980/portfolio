import type { Metadata } from "next";
import TermsContent from "@/components/legal/TermsContent";

export const metadata: Metadata = {
    title: "Terms & Conditions",
    description: "Terms & Conditions for asifahsan.com and personal tools developed by Asif Ahsan.",
    alternates: {
        canonical: "https://www.asifahsan.com/terms-and-conditions",
    },
    robots: {
        index: true,
        follow: true,
    },
};

export default function TermsPage() {
    return <TermsContent />;
}
