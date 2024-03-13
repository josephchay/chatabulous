import { ReactNode } from "react";
import { sections } from "@/app/(main)/(chatarea)/(selection)/data";

interface ChatareaSectionsProps {
  text: string;
  icon: ReactNode;
  active: boolean;
}

const ChatareaSections = ({
  text,
  icon,
  active,
}: ChatareaSectionsProps) => {
  return (
    <div
      className="flex items-center my-2 cursor-pointer"
    >
      <div
        className="flex items-center"
      >
        <div>
          { icon }
        </div>
        <span
          className="ml-3 text-sm"
        >
          { text }
        </span>
      </div>
      {
        active && (
          <span
            className="inline-block ml-4 bg-neutral-800 rounded-full w-2 h-2"
          >{ /* Active Circle Indicator */ }</span>
        )
      }
    </div>
  )
}

export const MainChatareaSections = () => {
  return (
    <div
      className="flex flex-col font-medium"
    >
      {
        sections.map((section, index) => (
          <ChatareaSections
            key={ index }
            text={ section.name }
            icon={ section.icon }
            active={ section.active }
          />
        ))
      }
    </div>
  )
}
