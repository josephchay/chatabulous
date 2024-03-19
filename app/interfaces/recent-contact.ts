import { StaticImageData } from "next/image";

import { UserStatus } from "@/app/enums/user-status";

export interface RecentContactInterface {
  id: number; // other contact's user id
  name: string;
  img: StaticImageData;
  status: UserStatus;
  typingToConversationId: number | false;  // conversation id typing to, otherwise false
  lastSeenDuration: string;
}
