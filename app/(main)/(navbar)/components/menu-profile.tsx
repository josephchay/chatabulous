"use client";

import Image from "next/image";
import { useEffect, useState} from "react";
import { FiLogOut, FiUser } from "react-icons/fi";
import { Catalogue } from "@/app/_components/lists/catalogue";
import useBetterMediaQuery from "@/app/hooks/useBetterMediaQuery";
import {UserInterface} from "@/app/data/users";

interface ProfileInterface {
  user: UserInterface;
}

export const MenuProfile = ({
  user,
}: ProfileInterface) => {
  const isLgScreen = useBetterMediaQuery('(min-width: 1024px)');

  const [isOpen, setIsOpen] = useState(false);
  const [iconSize, setIconSize] = useState(18);

  const links = [
    {
      icon: <FiUser
        size={ iconSize }
      />,
      label: "Profile",
    },
    {
      icon: <FiLogOut
        size={ iconSize }
        className="rotate-180"
      />,
      label: "Logout",
    },
  ];

  useEffect(() => {
    if (isLgScreen) {
      setIconSize(18);
    } else {
      setIconSize(16);
    }
  }, [isLgScreen]);

  const handleOpen = () => {
    setIsOpen(!isOpen);
  }

  return (
    <div
      className="w-full h-full md:w-auto md:h-auto mt-0 md:mt-auto relative flex items-center md:inline md:items-stretch"
    >
      <div
        className="bg-transparent border-none outline-transparent mt-2 mx-auto block md:w-10 md:h-10 w-8 h-8"
      >
        <Image
          src={ user.img }
          alt="Profile"
          width={ 80 }
          height={ 80 }
          onClick={ handleOpen }
          className="object-cover object-center w-full h-full rounded-full"
        />
      </div>
      <div
        className="absolute bottom-12 left-4"
      >
        <Catalogue
          isOpen={ isOpen }
          setIsOpen={ setIsOpen }
          items={ links }
        />
      </div>
    </div>
  )
}
