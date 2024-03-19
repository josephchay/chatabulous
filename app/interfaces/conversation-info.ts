import { StaticImageData } from "next/image";

import { SectionType } from "@/app/enums/section-type";
import { UserStatus } from "@/app/enums/user-status";

export interface ConversationInfoInterface {
  section: SectionType;
  initiator: ConversationInfoInitiatorInterface;
  respondent: ConversationInfoRespondentInterface;
}

export interface ConversationInfoInitiatorInterface {  // me / current user
  id: number;
  draftContent: string;
}

export interface ConversationInfoRespondentInterface {  // other user
  id: number;
  name: string;
  img: StaticImageData;
  status: UserStatus;
  typingToConversationId: number | false;  // conversation id typing to, otherwise false
  lastSeenDuration: string;
}
