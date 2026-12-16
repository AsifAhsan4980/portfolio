import type { Metadata } from "next";
import PrivacyPolicyContent from "@/components/legal/PrivacyPolicyContent";

export const metadata: Metadata = {
    title: "Privacy Policy",
    description: "Privacy Policy for asifahsan.com and personal tools developed by Asif Ahsan.",
    alternates: {
        canonical: "https://www.asifahsan.com/privacy-policy",
    },
    robots: {
        index: true,
        follow: true,
    },
};

export default function PrivacyPolicyPage() {
    return <PrivacyPolicyContent />;
}
