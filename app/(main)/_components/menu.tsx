"use client";

import { useState } from "react";
import { MenuLink } from "@/app/(main)/_components/menu-link";
import { MenuProfile } from "@/app/(main)/_components/menu-profile";

export const MainMenu = () => {
  const [activeLink, setActiveLink] = useState("Chats");

  const handleActiveLink = (type: string) => {
    setActiveLink(type);
  }

  return (
    <ul className="list-none flex flex-row h-full md:flex-col p-0 md:pt-8 md:pb-4">
      <MenuLink
        type="Chats"
        href="/"
        icon="/icons/chats.svg"
        activeHandler={ handleActiveLink }
        isActive={ activeLink === "Chats" }
      />
      <MenuLink
        type="Calls"
        href="/calls"
        icon="icons/calls.svg"
        activeHandler={ handleActiveLink }
        isActive={ activeLink === "Calls" }
      />
      <MenuLink
        type="Statuses"
        href="/statuses"
        icon="/icons/statuses.svg"
        activeHandler={ handleActiveLink }
        isActive={ activeLink === "Statuses" }
      />
      <MenuLink
        type="Contacts"
        href="/contacts"
        icon="icons/user.svg"
        activeHandler={ handleActiveLink }
        isActive={ activeLink === "Contacts" }
      />
      <MenuLink
        type="Settings"
        href="/settings"
        icon="/icons/settings.svg"
        activeHandler={ handleActiveLink }
        isActive={ activeLink === "Settings" }
      />
      <MenuProfile />
    </ul>
  )
}
