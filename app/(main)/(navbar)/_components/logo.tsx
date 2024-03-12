"use client";

import Image from "next/image";
import Link from "next/link";

interface MainLogoProps {
  img: string;
  name: string;
}

export const MainLogo = ({
  img,
  name,
}: MainLogoProps) => {
  return (
    <Link
      href="/"
      className="hidden md:flex md:items-center md:justify-center h-20 no-underline
      text-2xl text-center"
    >
      <Image
        src={ img }
        alt={ name }
        width={ 40 }
        height={ 40 }
      />
    </Link>
  )
}
