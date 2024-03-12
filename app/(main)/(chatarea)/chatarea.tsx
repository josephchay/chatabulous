"use client";

import { MainRecentChats } from "@/app/(main)/(chatarea)/(recent-chats)/recent-chats";
import { MainChatConversation } from "@/app/(main)/(chatarea)/(conversation)/chat-conversation";

export const MainChatArea = () => {
  return (
    <div
      className="w-full"
    >
      <MainRecentChats />
      <MainChatConversation />
    </div>
  );
}
