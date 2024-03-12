import { MainNavbar } from "@/app/(main)/(navbar)/navbar";
import { MainChatArea } from "@/app/(main)/(chatarea)/chatarea";

function MainPage() {
  return (
    <div
      className="min-h-screen flex items-center justify-center bg-neutral-50
      bg-[url('/assets/imgs/bg-mockup.png')] bg-center bg-no-repeat bg-cover"
    >
      <div
        className="relative w-full max-w-[unset] h-screen 2xl:max-w-[1440px] 2xl:h-[760px] rounded-none 2xl:rounded-2xl
        bg-neutral-50/90 backdrop-blur-2xl shadow-[0_8px_30px_rgb(0,0,0,0.12)]
        flex"
      >
        <MainNavbar />
        <MainChatArea />
      </div>
    </div>
  );
}

export default MainPage;
