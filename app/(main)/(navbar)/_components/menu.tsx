"use client";

import {useEffect, useState} from "react";

import { MenuLink } from "@/app/(main)/(navbar)/_components/menu-link";
import { MenuProfile } from "@/app/(main)/(navbar)/_components/menu-profile";
import { FiAperture, FiMessageSquare, FiPhone, FiSettings, FiUser } from "react-icons/fi";
import useBetterMediaQuery from "@/app/hooks/useBetterMediaQuery";
import {UserInterface} from "@/app/data/users";

interface MenuInterface {
  user: UserInterface;
}

export const MainMenu = ({
  user,
}: MenuInterface) => {
  const isLgScreen = useBetterMediaQuery('(min-width: 1024px)');

  const [navigationIconSize, setNavigationIconSize] = useState(18);

  const navigations = [
    {
      name: 'Chats',
      path: '/',
      icon: <FiMessageSquare
        size={ navigationIconSize }
      />,
    },
    {
      name: 'Calls',
      path: '/calls',
      icon: <FiPhone
        size={ navigationIconSize }
      />,
    },
    {
      name: 'Statuses',
      path: '/statuses',
      icon: <FiAperture
        size={ navigationIconSize }
      />,
    },
    {
      name: 'Contacts',
      path: '/contacts',
      icon: <FiUser
        size={ navigationIconSize }
      />,
    },
    {
      name: 'Settings',
      path: '/settings',
      icon: <FiSettings
        size={ navigationIconSize }
      />,
    }
  ];

  useEffect(() => {
    if (isLgScreen) {
      setNavigationIconSize(18);
    } else {
      setNavigationIconSize(16);
    }
  }, [isLgScreen]);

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
      <MenuProfile
        user={ user }
      />
    </div>
  )
}
