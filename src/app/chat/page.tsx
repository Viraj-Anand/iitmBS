import { Suspense } from "react";
import { ChatPage } from "@/components/chat/chat-page";
import { chatGroups } from "@/lib/chat-rooms";

export const metadata = { title: "Student chat", robots: { index: false } };

export default function Page() {
  return <Suspense><ChatPage groups={chatGroups()} /></Suspense>;
}
