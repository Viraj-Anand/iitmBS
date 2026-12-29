import { ModeratePanel } from "@/components/moderate-panel";
import { FeedbackModerate } from "@/components/feedback-moderate";
import { ChatModerate } from "@/components/chat/chat-moderate";
import { chatGroups } from "@/lib/chat-rooms";
import { loadCourses } from "@/lib/content";
import { decodeText } from "@/lib/utils";

export const metadata = { title: "Moderation", robots: { index: false } };

export default function ModeratePage() {
  const courseNames = Object.fromEntries(loadCourses().map(({ code, title }) => [code, decodeText(title)]));
  const chatNames = Object.fromEntries(chatGroups().flatMap((group) => group.rooms).map((room) => [room.id, room.code ? `${room.code} ${room.name}` : room.name]));
  return <ModeratePanel courseNames={courseNames} feedback={<><FeedbackModerate /><ChatModerate rooms={chatNames} /></>} />;
}
