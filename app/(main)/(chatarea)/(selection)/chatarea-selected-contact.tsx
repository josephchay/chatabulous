"use client";

import { cn } from "@/lib/utils";
import Image, { StaticImageData } from "next/image";
import useBetterMediaQuery from "@/app/hooks/useBetterMediaQuery";

interface ChatareaSelectedContactInterface {
  img?: StaticImageData;
  name?: string;
  haveRightMargin: boolean;
}

export const MainChatareaSelectedContact = ({
  img,
  name,
  haveRightMargin,
}: ChatareaSelectedContactInterface) => {
  const isLgScreen = useBetterMediaQuery('(min-width: 1024px)');

  const [firstName, lastName] = name?.split(' ') || ['', 'User'];
  const defaultImage = img || require('@/public/assets/imgs/profiles/placeholder.jpg');

  return (
    <>
      <div
        className="relative mt-4 pb-3"
      >
        <span
          className="relative z-10 pr-1 text-xs font-medium text-neutral-400"
        >
          Engagement
        </span>
      </div>
      <div
        className={ haveRightMargin ? 'mr-4' : '' } // added to match the scrollbar width of the recent chats
      >
        <ul
          className="list-none"
        >
          <li>
            <div
              className={cn(
                "flex items-center no-underline rounded-lg mr-1 py-2 px-3",
              )}
            >
              <Image
                className="w-8 h-8 rounded-full object-cover object-center shrink-0 mr-3"
                src={ defaultImage }
                width={ 200 }
                height={ 200 }
                alt=""
              />
              <div
                className="mr-3 w-full whitespace-nowrap overflow-hidden text-ellipsis text-xs lg:text-sm text-neutral-800 font-medium"
              >
                { isLgScreen ? name : `${firstName.charAt(0)}. ${lastName}` }
              </div>
            </div>
          </li>
        </ul>
      </div>
    </>
  )
}
