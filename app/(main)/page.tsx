"use client";

import { MainNavbar } from "@/app/(main)/(navbar)/navbar";
import { MainChatarea } from "@/app/(main)/(chatarea)/chatarea";

function MainPage() {
  return (
    <div
      onContextMenu={ (e) => e.preventDefault() }
      className="min-h-screen flex items-center justify-center bg-neutral-50
      bg-[url('/assets/imgs/bg-mockup-5.png')] bg-center bg-no-repeat bg-cover"
    >
      <div
        className="relative w-full max-w-[unset] h-screen 2xl:max-w-[1480px] 2xl:h-[800px] rounded-none 2xl:rounded-2xl
        bg-white bg-opacity-[.98] backdrop-blur-2xl shadow-[0_8px_30px_rgb(0,0,0,0.12)]
        flex"
      >
        <MainNavbar />
        <MainChatarea />
      </div>
    </div>
  );
}

export default MainPage;
