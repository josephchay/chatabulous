"use client";

import { MainChatareaActionArea } from "@/app/(main)/(chatarea)/(selection)/chatarea-action-area";
import {MainChatareaEngagement} from "@/app/(main)/(chatarea)/(engagement)/chatarea-engagement";

export const MainChatarea = () => {
  return (
    <div className="w-full h-full flex">
      <MainChatareaActionArea />
      <MainChatareaEngagement />
    </div>
  );
}
