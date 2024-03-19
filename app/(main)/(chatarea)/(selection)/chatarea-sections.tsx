import { ReactNode } from "react";

import { SectionType } from "@/app/enums/section-type";
import { sections } from "@/app/(main)/(chatarea)/(selection)/data";
import { CircleIndicator } from "@/app/_components/indicators/circle-indicator";

type SectionProps = {
  text: string;
  icon: ReactNode;
  active: boolean;
  onClick: () => void;
}

type Props = {
  selected: SectionType;
  onSectionClick: (section: SectionType) => void;
}

const Section = ({
  text,
  icon,
  active,
  onClick,
}: SectionProps) => {
  return (
    <div
      className="flex items-center m-1 font-medium"
    >
      <div
        onClick={ onClick }
        className="flex items-center p-1 cursor-pointer"
      >
        <div
          className="flex items-center"
        >
          <div>
            { icon }
          </div>
          <span
            className="ml-3 text-xs lg:text-sm"
          >
            { text }
          </span>
        </div>
        {active && (
          <div
            className="ml-6 mr-1"
          >
            <CircleIndicator
              switchedOn={ true }
            />
          </div>
        )}
      </div>
    </div>
  )
}

export const MainChatareaSections = ({
  selected,
  onSectionClick,
}: Props) => {
  return (
    <div
      className="flex flex-col"
    >
      {
        sections.map((section, index) => (
          <Section
            key={ index }
            text={ section.name }
            icon={ section.icon }
            active={ section.name === selected }
            onClick={ () => onSectionClick(section.name) }
          />
        ))
      }
    </div>
  )
}
