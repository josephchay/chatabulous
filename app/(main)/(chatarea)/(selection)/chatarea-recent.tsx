import { cn } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";

import useBetterMediaQuery from "@/app/hooks/useBetterMediaQuery";
import { ConversationInfoInterface } from "@/app/interfaces/conversation-info";
import { RecentContactInterface } from "@/app/interfaces/recent-contact";
import { useEffect, useRef } from "react";
import { CircleIndicator } from "@/app/_components/indicators/circle-indicator";
import { UserStatus } from "@/app/enums/user-status";
import { CircleStatus } from "@/app/_components/indicators/enums/circle-status";
import {AvatarCirclePing} from "@/app/_components/indicators/avatar-circle-ping";

interface MainChatareaRecentInterface {
  setScrollable: (scrollable: boolean) => void;
  data: RecentContactInterface[];
  selected?: ConversationInfoInterface;
  onLinkClick: (contactIndex: number) => void;
}

export const MainChatareaRecent = ({
  setScrollable,
  data,
  selected,
  onLinkClick,
}: MainChatareaRecentInterface) => {
  const isLgScreen = useBetterMediaQuery('(min-width: 1024px)');

  const listContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = listContainerRef.current;

    if (container) {
      const scrollable = container.scrollHeight > container.clientHeight;
      setScrollable(scrollable);
    }
  }, [setScrollable]);

  const handleLinkClick = (index: number) => {
    onLinkClick(index);
  }

  return (
    <>
      <div
        className="relative mt-4 pb-3"
      >
        <span
          className="relative z-10 pr-1 text-xs font-medium text-neutral-400"
        >
          Recent Directs
        </span>
      </div>
      <div
        ref={ listContainerRef }
        className="overflow-y-auto custom-scroll h-full"
      >
        <ul
          className="list-none"
        >
          {
            data.map((user, index) => {
              const [firstName, lastName] = user.name.split(" ");

              return (
                <li
                  key={ index }
                >
                  <Link
                    href="#"
                    onClick={ () => handleLinkClick(index) }
                    className={cn(
                      "flex items-center no-underline rounded-lg mr-1 py-2 px-3",
                      index === 0 ? "mb-2" : "my-2",
                      selected?.respondent.id === user.id ? "bg-neutral-200/60" : ""
                    )}
                  >
                    {user.status === UserStatus.TYPING ? (
                      <div
                        className="mr-3"
                      >
                        <AvatarCirclePing
                          img={ user.img }
                          size={ 32 }
                          switchedOn={ true }
                          status={ CircleStatus.INFO }
                        />
                      </div>
                    ) : (
                      <Image
                        className="w-8 h-8 rounded-full object-cover object-center shrink-0 mr-3"
                        src={ user.img }
                        width={ 200 }
                        height={ 200 }
                        alt=""
                      />
                    )}
                    <div
                      className="relative mr-3 w-full text-xs lg:text-sm truncate text-neutral-800 font-medium"
                    >
                      { isLgScreen ? user.name : `${firstName.charAt(0)}. ${lastName}` }
                    </div>
                  </Link>
                </li>
              )}
            )}
        </ul>
      </div>
    </>
  );
}
