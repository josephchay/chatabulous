import { StaticImageData } from "next/image";

import { UserStatus } from "@/app/enums/user-status";

export interface RecentContactInterface {
  id: number; // user id
  name: string;
  img: StaticImageData;
  status: UserStatus;
  typingTo: number | false;  // user id typing to, otherwise false
  lastSeenDuration: string;
  lastTalked: boolean;
}
