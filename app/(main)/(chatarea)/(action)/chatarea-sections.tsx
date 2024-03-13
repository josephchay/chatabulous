import { ReactNode } from "react";
import { sections } from "@/app/(main)/(chatarea)/(action)/data";

interface ChatareaSectionsProps {
  text: string;
  icon: ReactNode;
}

const ChatareaSections = ({
  text,
  icon,
}: ChatareaSectionsProps) => {
  return (
    <div
      className="flex items-center my-2"
    >
      { icon }
      <span
        className="ml-3 text-sm"
      >
        { text }
      </span>
    </div>
  )
}

export const MainChatareaSections = () => {
  return (
    <div
      className="flex flex-col ml-2 mt-8 font-medium"
    >
      {
        sections.map((section, index) => (
          <ChatareaSections
            key={ index }
            text={ section.name }
            icon={ section.icon }
          />
        ))
      }
    </div>
  )
}
