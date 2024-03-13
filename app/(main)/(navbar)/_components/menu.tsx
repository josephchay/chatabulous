"use client";

import { useState } from "react";

import { navigations } from "@/app/(main)/(navbar)/data";
import { MenuLink } from "@/app/(main)/(navbar)/_components/menu-link";
import { MenuProfile } from "@/app/(main)/(navbar)/_components/menu-profile";

export const MainMenu = () => {
  const [activeLink, setActiveLink] = useState("Chats");

  const handleActiveLink = (type: string) => {
    setActiveLink(type);
  }

  return (
    <div
      className="h-full flex flex-row md:flex-col ml-0 p-0 md:pt-8 md:pb-4"
    >
      {
        navigations.map((nav, index) => (
          <MenuLink
            key={ index }
            type={ nav.name }
            href="/"
            icon={ nav.icon }
            activeHandler={ handleActiveLink }
            isActive={ activeLink === nav.name }
          />
        ))
      }
      <MenuProfile />
    </div>
  )
}
