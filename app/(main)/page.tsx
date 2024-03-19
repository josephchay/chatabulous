"use client";

import { useEffect, useState } from "react";

import { UserInterface, users } from "@/app/data/users";
import { MainHome } from "@/app/(main)/home";
import { MainLogin } from "@/app/(main)/login";
import { sessionStorageName } from "@/app/(main)/data";
import {SectionType} from "@/app/enums/section-type";

type SessionInterface = {
  user?: UserInterface;
  section?: SectionType;
}

function MainPage() {
  const [session, setSession] = useState<SessionInterface>({
    user: undefined,
    section: undefined,
  });

  useEffect(() => {
    sessionStorage.removeItem(sessionStorageName); // reset

    const sessionData = sessionStorage.getItem(sessionStorageName);
    if (sessionData) {
      setSession(JSON.parse(sessionData));
    }
  }, []);

  useEffect(() => {
    sessionStorage.setItem(sessionStorageName, JSON.stringify(session));
  }, [session]);

  const setSessionUser = (id: number) => {
    setSession((prevState: any) => ({
      ...prevState,
      user: users.find((user: any) => user.id === id),
    }));
  }

  const setSessionSection = (section: SectionType) => {
    setSession((prevState: any) => ({
      ...prevState,
      section: section,
    }));
  }

  const setSessionUserDraft = (contact: UserInterface | undefined, draft: any) => {
    setSession((prevState: any) => ({
      ...prevState,
      user: {
        ...prevState.user,
        drafts: prevState.user.drafts.map((d: any) => {
          if (d.id === contact?.id) {
            return {
              ...d,
              content: draft,
            };
          }
          return d;
        }),
      },
    }));
  }

  return (
    <div
      onContextMenu={ (e) => e.preventDefault() }
      className="min-h-screen flex items-center justify-center bg-neutral-50
      bg-[url('/assets/imgs/backgrounds/mockup-5.png')] bg-center bg-no-repeat bg-cover"
    >
      <div
        className="relative w-full max-w-[unset] h-screen 2xl:max-w-[1480px] 2xl:h-[800px] rounded-none 2xl:rounded-2xl
        bg-white bg-opacity-[.98] backdrop-blur-2xl shadow-[0_8px_30px_rgb(0,0,0,0.12)]
        flex"
      >
        {session.user && session.section
          ? <MainHome
            user={ session.user }
            section={ session.section }
            setSection={ setSessionSection }
            setUserDraft={ setSessionUserDraft }
          />
          : <MainLogin
            setUser={ setSessionUser }
            setSection={ setSessionSection }
          />
        }
      </div>
    </div>
  );
}

export default MainPage;
