"use client";

import { cn } from "@/lib/utils";
import Image, {StaticImageData} from "next/image";
import Link from "next/link";

interface MainChatareaRecentProps {
  data: {
    img: StaticImageData;
    name: string;
    lastTalked: boolean;
  }[];
}

export const MainChatareaRecent = ({
  data,
}: MainChatareaRecentProps) => {
  return (
    <>
      <div
        className="relative mt-4 pb-3"
      >
        <span
          className="relative z-10 pr-1 text-sm font-medium text-neutral-400"
        >
          Recent Directs
        </span>
      </div>
      <div
        className="overflow-y-auto custom-scroll h-full"
        style={{
            mask: "linear-gradient(#000, #000, #000, #0000)",
        }}
      >
        <ul className="list-none">
          {
            data.map((user, index) => (
              <li
                key={ index }
              >
                <Link
                  href="#"
                  className={cn(
                    "flex items-center no-underline rounded-lg mr-6 py-2 px-2",
                    index === 0 ? "mb-2" : "my-2",
                    user.lastTalked ? "bg-neutral-200/60" : ""
                  )}
                >
                  <Image
                    className="w-8 h-8 rounded-full object-cover object-center shrink-0 mr-3"
                    src={ user.img }
                    width={ 200 }
                    height={ 200 }
                    alt=""
                  />
                  <span className="grid mr-3 w-full">
                    <span className="block text-sm font-medium">
                      { user.name }
                    </span>
                  </span>
                </Link>
              </li>
            ))
          }
        </ul>
      </div>
    </>
  );
}
