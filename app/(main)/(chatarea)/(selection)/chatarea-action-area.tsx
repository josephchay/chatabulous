import { cn } from "@/lib/utils";
import { useState } from "react";

import { MainChatareaNewButton } from "@/app/(main)/(chatarea)/(selection)/chatarea-new-button";
import { MainChatareaSections } from "@/app/(main)/(chatarea)/(selection)/chatarea-sections";
import { MainChatareaBreadcrumb } from "@/app/(main)/(chatarea)/(selection)/main-chatarea-breadcrumb";
import { MainChatareaSelectedContact } from "@/app/(main)/(chatarea)/(selection)/chatarea-selected-contact";
import { MainChatareaRecent } from "@/app/(main)/(chatarea)/(selection)/chatarea-recent";
import { ConversationInfoInterface } from "@/app/interfaces/conversation-info";
import { RecentContactInterface } from "@/app/interfaces/recent-contact";
import { SectionType } from "@/app/enums/section-type";

interface ChatareaActionAreaInterface {
  smallScreenVisible: boolean;
  currentData?: ConversationInfoInterface;
  recentData: RecentContactInterface[];
  onSectionClick: (section: SectionType) => void;
  onRecentLinkClick: (contactIndex: number) => void;
}

export const MainChatareaActionArea = ({
  smallScreenVisible,
  currentData,
  recentData,
  onSectionClick,
  onRecentLinkClick,
}: ChatareaActionAreaInterface) => {
  const [recentListScrollable, setRecentListScrollable] = useState<boolean>(false);

  return (
    <div
      className={cn(
        "w-full im:w-1/5 lg:w-1/6 h-full im:flex flex-col ml-6 z-50 select-none",
        smallScreenVisible ? "flex" : "hidden",
      )}
    >
      <div
        className="mt-6 mb-12"
      >
        <MainChatareaBreadcrumb
          section={ currentData?.section ? currentData?.section : SectionType.DIRECTS }
          engagement={ currentData?.respondent.name }
        />
      </div>
      <MainChatareaNewButton />
      <div
        className='mt-6 ml-2'
      >
        <MainChatareaSections
          selected={ currentData?.section ? currentData?.section : SectionType.DIRECTS }
          onSectionClick={ onSectionClick }
        />
      </div>
      {currentData && (
        <MainChatareaSelectedContact
          img={ currentData?.respondent.img }
          name={ currentData?.respondent.name }
          haveRightMargin={ recentListScrollable }
        />
      )}
      <MainChatareaRecent
        setScrollable={ setRecentListScrollable }
        data={ recentData }
        selected={ currentData }
        onLinkClick={ onRecentLinkClick }
      />
    </div>
  )
}
