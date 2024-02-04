import { MainNavbar } from "@/app/(main)/_components/navbar";

function MainPage() {
  return (
    <div className="min-h-screen flex items-center justify-center shadow-[inset_0_160px_0_0_#1a1a1a] bg-neutral-50">
      <div className="relative w-full max-w-[unset] h-screen bg-neutral-50 rounded-none shadow-[0_8px_30px_rgb(0,0,0,0.12)] 2xl:max-w-[1480px] 2xl:h-[760px] 2xl:rounded-md">
        <MainNavbar />
      </div>
    </div>
  );
}

export default MainPage;
