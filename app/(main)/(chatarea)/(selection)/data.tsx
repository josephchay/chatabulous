import { FiCheckCircle, FiFileText, FiHash, FiSend } from "react-icons/fi";
import { SectionType } from "@/app/enums/section-type";

const sectionIconSize = 18;

export const sections = [
  {
    name: SectionType.CHANNELS,
    icon: <FiHash
      size={ sectionIconSize }
    />,
  },
  {
    name: SectionType.DIRECTS,
    icon: <FiSend
      size={ sectionIconSize }
    />,
  },
  {
    name: SectionType.DRAFTS,
    icon: <FiFileText
      size={ sectionIconSize }
    />,
  },
  {
    name: SectionType.UNDREAD,
    icon: <FiCheckCircle
      size={ sectionIconSize }
    />,
  }
];
