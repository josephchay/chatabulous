"use client";

import { MainLogo } from "@/app/(main)/(navbar)/_components/logo";
import { MainMenu } from "@/app/(main)/(navbar)/_components/menu";
import { logoImgPath, logoName } from "@/app/(main)/(navbar)/data";
import {UserInterface} from "@/app/data/users";

interface NavbarInterface {
  user: UserInterface;
}

export const MainNavbar = ({
  user,
}: NavbarInterface) => {
  return (
    <aside
      className="flex flex-col w-20 border-r border-neutral-200"
    >
      <MainLogo
        img={ logoImgPath }
        name={ logoName }
      />
      <MainMenu
        user={ user }
      />
    </aside>
  );
}
