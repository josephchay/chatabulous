import { ReactNode } from "react";
import { sections } from "@/app/(main)/(chatarea)/(selection)/data";
import { CircleIndicator } from "@/app/_components/indicators/circle-indicator";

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
      className="flex items-center m-1"
    >
      <div
        className="flex items-center p-1 cursor-pointer"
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
            <div
              className="ml-6 mr-1"
            >
              <CircleIndicator
                switchedOn={ true }
              />
            </div>
          )
        }
      </div>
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
