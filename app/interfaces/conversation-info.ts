import { StaticImageData } from "next/image";

import { ConversationType } from "@/app/enums/conversation-type";
import { UserStatus } from "@/app/enums/user-status";

export interface ConversationInfoInterface {
  section: ConversationType;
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
