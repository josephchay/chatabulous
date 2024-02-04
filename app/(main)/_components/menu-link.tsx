import Link from "next/link";
import Image from "next/image";

import { cn } from "@/lib/utils";

interface MenuLinkProps {
  type: string;
  href: string;
  icon: string;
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
  return (
    <li
      className="w-full h-full md:w-auto md:h-auto group"
      onClick={() => activeHandler(type)}
    >
      <Link
        href={ href }
        className={cn(
          "flex items-center justify-center p-4 text-2xl no-underline relative w-full h-full transition-colors " +
          "ease-in-out",
          isActive ? "shadow-[inset_0_4px_0_0_#1a1a1a] bg-neutral-200 md:shadow-[inset_4px_0_0_0_#1a1a1a]" : "",
        )}
      >
        <Image
          src={ icon }
          alt={ type }
          width={ 18 }
          height={ 18 }
        />
        <span
          className="block absolute top-1/2 translate-y-[-50%] md:left-[calc(100%-16px)] rounded-sm text-sm py-2 px-4
          bg-neutral-500/60 text-neutral-50 opacity-0 invisible transition-all ease-in-out
          group-hover:opacity-100 group-hover:visible group-hover:top-[calc(-100%+20px)] md:group-hover:left-[calc(100%-8px)] md:group-hover:top-[50%]"
        >
          { type }
        </span>
      </Link>
    </li>
  );
}
