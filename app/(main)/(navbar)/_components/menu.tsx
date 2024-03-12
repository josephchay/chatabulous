"use client";

import { useState } from "react";
import { MenuLink } from "@/app/(main)/(navbar)/_components/menu-link";
import { MenuProfile } from "@/app/(main)/(navbar)/_components/menu-profile";
import { FiAperture, FiMessageSquare, FiPhone, FiSettings, FiUser } from "react-icons/fi";

export const MainMenu = () => {
  const [activeLink, setActiveLink] = useState("Chats");

  const handleActiveLink = (type: string) => {
    setActiveLink(type);
  }

  return (
    <div
      className="h-full flex flex-row md:flex-col ml-0 p-0 md:pt-8 md:pb-4"
    >
      <MenuLink
        type="Chats"
        href="/"
        icon={ <FiMessageSquare
          size={ 20 }
        /> }
        activeHandler={ handleActiveLink }
        isActive={ activeLink === "Chats" }
      />
      <MenuLink
        type="Calls"
        href="/calls"
        icon={ <FiPhone
          size={ 20 }
        /> }
        activeHandler={ handleActiveLink }
        isActive={ activeLink === "Calls" }
      />
      <MenuLink
        type="Statuses"
        href="/statuses"
        icon={ <FiAperture
          size={ 20 }
        /> }
        activeHandler={ handleActiveLink }
        isActive={ activeLink === "Statuses" }
      />
      <MenuLink
        type="Contacts"
        href="/contacts"
        icon={ <FiUser
          size={ 20 }
        /> }
        activeHandler={ handleActiveLink }
        isActive={ activeLink === "Contacts" }
      />
      <MenuLink
        type="Settings"
        href="/settings"
        icon={ <FiSettings
          size={ 20 }
        /> }
        activeHandler={ handleActiveLink }
        isActive={ activeLink === "Settings" }
      />
      <MenuProfile />
    </div>
  )
}
