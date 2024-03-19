import { cn } from "@/lib/utils";
import { FiArrowLeft } from "react-icons/fi";

import { UserDraftInterface, UserInterface } from "@/app/data/users";
import { MainChatareaSearchbar } from "@/app/(main)/(chatarea)/(engagement)/chatarea-searchbar";
import { MainChatareaHeader } from "@/app/(main)/(chatarea)/(engagement)/chatarea-header";
import { MainChatareaForm } from "@/app/(main)/(chatarea)/(engagement)/chatarea-form";
import { ConversationInfoInterface } from "@/app/interfaces/conversation-info";
import { ConversationInterface } from "@/app/interfaces/conversation";
import { MainChatareaConversation } from "@/app/(main)/(chatarea)/(engagement)/chatarea-conversation";
import useBetterMediaQuery from "@/app/hooks/useBetterMediaQuery";

interface ChatareaEngagementBackButtonInterface {
  onBack: () => void;
}

interface ChatareaEngagementInterface {
  smallScreenVisible: boolean;
  onBack: () => void;
  user: UserInterface;
  currentData?: ConversationInfoInterface;
  conversationData?: ConversationInterface;
  setUserDraft: (draft: UserDraftInterface) => void;
}

const ChatareaEngagementBackButton = ({
  onBack,
}: ChatareaEngagementBackButtonInterface) => {
  return (
    <div
      onClick={ onBack }
      className="p-2 rounded-lg cursor-pointer bg-neutral-200/40 hover:bg-neutral-200/60 text-neutral-800 transition-colors"
    >
      <FiArrowLeft
        size={ 16 }
      />
    </div>
  );
}

export const MainChatareaEngagement = ({
  smallScreenVisible,
  onBack,
  user,
  currentData,
  conversationData,
  setUserDraft,
}: ChatareaEngagementInterface) => {
  const isLgScreen = useBetterMediaQuery('(min-width: 1024px)');

  return (
    <div
      className={cn(
        "w-full im:w-4/5 lg:w-5/6 h-full im:flex flex-col",
        smallScreenVisible ? "flex" : "hidden",
      )}
    >
      <div
        className="flex items-center justify-between im:justify-end my-4 mx-6"
      >
        {!isLgScreen && (
          <ChatareaEngagementBackButton
            onBack={ onBack }
          />
        )}
        <MainChatareaSearchbar />
      </div>
      <MainChatareaHeader
        contactName={ currentData?.respondent.name }
        contactStatus={ currentData?.respondent.status }
        contactLastSeenDuration={ currentData?.respondent.lastSeenDuration }
      />
      <div
        className="flex flex-col overflow-hidden h-full mt-4 mb-6 mx-6 rounded-xl border border-neutral-400/60"
      >
        <MainChatareaConversation
          data={ conversationData }
          initiatorUserData={ currentData?.initiator }
          respondentUserData={ currentData?.respondent }
        />
        {conversationData && (
          <MainChatareaForm
            currentData={ currentData }
            hasDraft={ user.drafts.some(d => d.conversationId === currentData?.respondent.id) }
            setDraft={ (draft: UserDraftInterface) => setUserDraft(draft) }
          />
        )}
      </div>
    </div>
  );
};
