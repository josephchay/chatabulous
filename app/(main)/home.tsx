import { UserInterface } from "@/app/data/users";
import { MainNavbar } from "@/app/(main)/(navbar)/navbar";
import { MainChatarea } from "@/app/(main)/(chatarea)/chatarea";

interface MainHomeInterface {
  user: UserInterface;
  setUserDraft: (contact: UserInterface | undefined, draft: any) => void;
}

export const MainHome = ({
  user,
  setUserDraft,
}: MainHomeInterface) => {
  return (
    <>
      <MainNavbar
        user={ user }
      />
      <MainChatarea
        user={ user }
        setUserDraft={ setUserDraft }
      />
    </>
  )
}
