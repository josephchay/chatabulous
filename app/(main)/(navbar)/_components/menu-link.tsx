import Link from "next/link";
import Image from "next/image";

import { cn } from "@/lib/utils";
import {ReactNode} from "react";

interface MenuLinkProps {
  type: string;
  href: string;
  icon: ReactNode;
  activeHandler: (type: string) => void;
  isActive?: boolean;
}

export const MenuLink = ({
  type,
  href,
  icon,
  activeHandler,
  isActive,
}: MenuLinkProps) => {
  const handleClick = () => {
    activeHandler(type);
  }

  return (
    <div
      className="flex items-center justify-center w-full h-full md:w-auto md:h-auto my-2
      group"
      onClick={ handleClick }
    >
      <Link
        href={ href }
        className={cn(
          "flex items-center justify-center p-3 text-2xl no-underline relative w-3/5 h-full transition-colors " +
          "ease-in-out",
          isActive ? "bg-neutral-200/60 rounded-lg" : "",
        )}
      >
        <div>
          { icon }
        </div>
        <span
          className="block absolute top-1/2 translate-y-[-50%] md:left-[calc(100%-16px)] rounded-lg text-sm py-2 px-4
          bg-neutral-800 text-neutral-50 opacity-0 invisible transition-all ease-in-out
          group-hover:opacity-100 group-hover:visible group-hover:top-[calc(-100%+20px)] md:group-hover:left-[calc(100%+8px)] md:group-hover:top-[50%]
          z-50"
        >
          { type }
        </span>
      </Link>
    </div>
  );
}
