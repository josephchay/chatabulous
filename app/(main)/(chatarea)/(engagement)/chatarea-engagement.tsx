"use client";

import {current} from "@/app/(main)/(chatarea)/(engagement)/data";
import {MainChatareaSearchbar} from "@/app/(main)/(chatarea)/(engagement)/chatarea-searchbar";
import {MainChatareaHeader} from "@/app/(main)/(chatarea)/(engagement)/chatarea-header";
import {MainChatareaConversation} from "@/app/(main)/(chatarea)/(engagement)/chatarea-conversation";
import {MainChatareaForm} from "@/app/(main)/(chatarea)/(engagement)/chatarea-form";
import {useRef} from "react";

export const MainChatareaEngagement = () => {
  const conversationAreaRef = useRef<HTMLDivElement>(null);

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
        contactName={ current.other.name }
        lastSeen={ current.other.lastSeen }
      />
      <div
        ref={ conversationAreaRef }
        className="flex flex-col overflow-hidden h-full mt-4 mb-6 mx-6 rounded-xl border border-neutral-400/60"
      >
        <MainChatareaConversation
          parentX={ conversationAreaRef.current?.offsetLeft || 0 }
          parentY={ conversationAreaRef.current?.offsetTop || 0 }
          parentWidth={ conversationAreaRef.current?.offsetWidth || 0 }
          parentHeight={ conversationAreaRef.current?.offsetHeight || 0 }
        />
        <MainChatareaForm />
      </div>
    </div>
  )
}
