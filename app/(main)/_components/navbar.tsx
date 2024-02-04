"use client";

import { MainLogo } from "@/app/(main)/_components/logo";
import { MainMenu } from "@/app/(main)/_components/menu";

export const MainNavbar = () => {
  return (
    <aside
      className="absolute rounded-l-md flex flex-col left-0 top-[unset] bottom-0 md:top-0 w-full md:w-16 h-12
      md:h-full bg-neutral-50 z-50"
    >
      <MainLogo />
      <MainMenu />
    </aside>
  );
}
