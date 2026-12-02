"use client";

import dynamic from "next/dynamic";

const ChatBot = dynamic(() => import("@/components/chatbot/ChatBot"), { ssr: false });
const TodayInHistory = dynamic(() => import("@/components/ui/TodayInHistory"), { ssr: false });

export default function DeferredWidgets() {
    return (
        <>
            <ChatBot />
            <TodayInHistory />
        </>
    );
}
