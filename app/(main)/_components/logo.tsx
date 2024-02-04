"use client";

import Image from "next/image";
import Link from "next/link";

export const MainLogo = () => {
  return (
    <Link
      href="/"
      className="text-2xl hidden text-center p-3 no-underline md:block"
    >
      <Image
        src="/logo.png"
        alt="Chatbulous"
        width="40"
        height="40"
      />
    </Link>
  )
}
