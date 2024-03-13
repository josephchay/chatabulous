"use client";

import {MainChatareaSearchbar} from "@/app/(main)/(chatarea)/(engagement)/chatarea-searchbar";
import {MainChatareaHeader} from "@/app/(main)/(chatarea)/(engagement)/chatarea-header";
import {currentlyEngaged} from "@/app/(main)/(chatarea)/(selection)/data";
import {MainChatareaConversation} from "@/app/(main)/(chatarea)/(engagement)/chatarea-conversation";

export const MainChatareaEngagement = () => {
  return (
    <div
      className="flex flex-col h-full w-5/6"
    >
      <div
        className="flex justify-end my-4 mr-6"
      >
        <MainChatareaSearchbar />
      </div>
      <MainChatareaHeader
        contactName={ currentlyEngaged.name }
        lastSeen={ currentlyEngaged.lastSeen }
      />
      <MainChatareaConversation />
    </div>
  )
}
