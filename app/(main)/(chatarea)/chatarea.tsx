"use client";

import { MainChatareaActionArea } from "@/app/(main)/(chatarea)/(action)/chatarea-action-area";

import "./(conversation)/testtest.css";
export const MainChatarea = () => {
  return (
    <div className="relative w-full">
      <MainChatareaActionArea />
      {/*<MainChatConversation />*/}
    </div>
  );
}
