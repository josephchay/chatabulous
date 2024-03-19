import { StaticImageData } from "next/image";

import { SectionType } from "@/app/enums/section-type";
import { UserStatus } from "@/app/enums/user-status";

export interface ConversationInfoInterface {
  section: SectionType;
  other: {
    id: number;
    name: string;
    img: StaticImageData;
    status: UserStatus;
    typingTo: number | false;  // user id typing to, otherwise false
    lastSeenDuration: string;
  };
  me: {
    id: number;
    draftContent: string;
  };
}
