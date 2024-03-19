import { UserInterface } from "@/app/data/users";
import { MainNavbar } from "@/app/(main)/(navbar)/navbar";
import { MainChatarea } from "@/app/(main)/(chatarea)/chatarea";
import { SectionType } from "@/app/enums/section-type";

interface MainHomeInterface {
  user: UserInterface;
  section: SectionType;
  setSection: (section: SectionType) => void;
  setUserDraft: (contact: UserInterface | undefined, draft: any) => void;
}

export const MainHome = ({
  user,
  section,
  setSection,
  setUserDraft,
}: MainHomeInterface) => {
  return (
    <>
      <MainNavbar
        user={ user }
      />
      <MainChatarea
        user={ user }
        section={ section }
        setSection={ setSection }
        setUserDraft={ setUserDraft }
      />
    </>
  )
}
