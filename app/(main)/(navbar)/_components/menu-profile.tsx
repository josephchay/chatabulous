"use client";

import Image from "next/image";
import {ReactNode, useState} from "react";
import { cn } from "@/lib/utils";
import {FiLogOut, FiUser} from "react-icons/fi";

const MenuProfileLink = ({
  icon,
  text,
}: {
  icon: ReactNode;
  text: string;
}) => {
  return (
    <div>
      <div className="relative w-full h-full transition-colors
        ease-in-out flex py-3 pl-3 pr-3 md:pl-3 md:pr-6 no-underline text-neutral-800 text-sm"
      >
        <div
          className="mr-2"
        >
          { icon }
        </div>
        <div>
          { text }
        </div>
      </div>
    </div>
  )
}

export const MenuProfile = () => {
  const [isOpen, setIsOpen] = useState(false);

  const handleOpen = () => {
    setIsOpen(!isOpen);
  }

  return (
    <div
      className="w-full h-full md:w-auto md:h-auto mt-0 md:mt-auto relative flex items-center md:inline md:items-stretch"
    >
      <div
        className="bg-transparent border-none outline-transparent mt-2 mx-auto block cursor-pointer md:w-10 md:h-10 w-8 h-8"
      >
        <Image
          src="/assets/imgs/profiles/p.jpg"
          alt="Profile"
          width={ 40 }
          height={ 40 }
          onClick={ handleOpen }
          className="object-cover object-center w-full h-full rounded-md md:rounded-xl"
        />
      </div>
      <div
        className={cn(
          "absolute bottom-full left-auto md:left-4 right-4 md:right-auto bg-neutral-200 shadow-sm rounded-lg p-4" +
          "origin-bottom-left transition-all ease-in-out",
          isOpen ? "opacity-100 visible scale-100" : "opacity-0 hidden scale-90"
        )}
      >
        <MenuProfileLink
          icon={ <FiUser
            size={ 20 }
          /> }
          text="Profile"
        />
        <MenuProfileLink
          icon={ <FiLogOut
            size={ 20 }
            className="rotate-180"
          /> }
          text="Logout"
        />
      </div>
    </div>
  )
}
