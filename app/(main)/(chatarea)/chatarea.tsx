import { useEffect, useState } from "react";

import { UserDraftInterface, UserInterface, users } from "@/app/data/users";
import { MainChatareaActionArea } from "@/app/(main)/(chatarea)/(selection)/chatarea-action-area";
import { MainChatareaEngagement } from "@/app/(main)/(chatarea)/(engagement)/chatarea-engagement";
import { ConversationInfoInterface } from "@/app/interfaces/conversation-info";
import { RecentContactInterface } from "@/app/interfaces/recent-contact";
import { conversations } from "@/app/data/conversations";
import { ConversationInterface } from "@/app/interfaces/conversation";
import { SectionType } from "@/app/enums/section-type";

type LastChats = {
  [date: string]: number;
}

type Props = {
  user: UserInterface;
  setUserDraft: (contact: UserInterface | undefined, draft: any) => void;
}

const getEngagedContact = (section: SectionType, current: UserInterface, contact: RecentContactInterface): ConversationInfoInterface => {
  return {
    section: section,
    respondent: {
      id: contact.id,
      name: contact.name,
      img: contact.img,
      status: contact.status,
      typingToConversationId: contact.typingToConversationId,
      lastSeenDuration: contact.lastSeenDuration,
    },
    initiator: {
      id: current.id,
      draftContent: current.drafts.find(d => conversations[d.conversationId])?.content || '',
    }
  };
};

export const MainChatarea = ({
  user,
  setUserDraft,
}: Props) => {
  const [currentData, setCurrentData] = useState<ConversationInfoInterface>();
  const [recentData, setRecentData] = useState<RecentContactInterface[]>([]);
  const [conversationData, setConversationData] = useState<ConversationInterface>();

  const [selectedContactUser, setSelectedContactUser] = useState<UserInterface>();

  useEffect(() => {
    const lastChats: LastChats[] = [];
    const userConversations = conversations.filter((conv) => conv.userIds.includes(user.id));

    userConversations.forEach(conversation => {
      const respondentUserId = conversation.userIds.find(userId => userId !== user.id);

      if (respondentUserId) {
        const dates = Object.keys(conversation.threads);
        const lastDateKey = dates[dates.length - 1]; // Extracting the last date key

        if (lastDateKey) {
          const dateObj = { [lastDateKey]: respondentUserId };
          lastChats.push(dateObj);
        }
      }
    });

    // Sort the array based on the datetime in descending order
    lastChats.sort((a, b) => {
      const dateA = new Date(Object.keys(b)[0]);
      const dateB = new Date(Object.keys(a)[0]);
      return dateB.getTime() - dateA.getTime();
    }).reverse();

    const recent = lastChats.map((lastChat, index): RecentContactInterface | null => {
      const date = Object.keys(lastChat)[0];
      const userId = lastChat[date];
      const respondentUser = users.find(u => u.id === userId);

      if (respondentUser) {
        return {
          id: respondentUser.id,
          name: respondentUser.name,
          img: respondentUser.img,
          status: respondentUser.status,
          typingToConversationId: respondentUser.typingToConversationId,
          lastSeenDuration: respondentUser.lastSeenDuration,
        };
      }

      return null; // Ensure each iteration returns an object or null
    }).filter(Boolean) as RecentContactInterface[]; // Filter out undefined values and assert type to RecentInterface

    setRecentData(recent);
  }, [user.id, user.lastTalkedToConversationId]);

  useEffect(() => {
    const respondentUser = currentData?.respondent;

    const conversation = conversations.find(conv => {
      if (conv.userIds.includes(user.id) && conv.userIds.includes(respondentUser?.id as number)) {
        return conv;
      }
    });

    // if (respondentUser?.typingTo === user.id) {
    //   // append typing indicator as the last message to the last thread
    //   const threadKeys = Object.keys(conversation!.threads);
    //   const lastThread = conversation?.threads[threadKeys[threadKeys.length - 1]];
    //
    //   if (lastThread) {
    //     lastThread.push({
    //       respondent: [
    //         {
    //           status: ConversationMessageStatus.TYPING,
    //           text: '',
    //           time: getFormatted12HourTime(),
    //           reactions: [],
    //         }
    //       ]
    //     });
    //   }
    // }

    setConversationData(conversation);
  }, [currentData?.respondent, user.id]);

  useEffect(() => {

  }, []);

  const updateCurrentlyEngaged = (section: SectionType, recentIndex: number) => {
    const selectedRecent = recentData[recentIndex];
    setSelectedContactUser(users.find(u => u.id === selectedRecent.id));
    const current = getEngagedContact(section, user, selectedRecent);
    setCurrentData(current);

    console.log(current.initiator.draftContent)
  }

  const [smScreenActionAreaVisible, setSmScreenActionAreaVisible] = useState(true);

  const toggleActionAreaVisibility = () => {
    setSmScreenActionAreaVisible(!smScreenActionAreaVisible);
  }

  const setDraft = (draft: UserDraftInterface) => {
    setUserDraft(selectedContactUser, draft);
  }

  return (
    <div
      className="w-full h-full flex"
    >
      <MainChatareaActionArea
        smallScreenVisible={ smScreenActionAreaVisible }
        currentData={ currentData }
        recentData={ recentData }
        onSectionClick={ (section: SectionType) => updateCurrentlyEngaged(section, 0) }
        onRecentLinkClick={ (contactIndex: number) => {
          smScreenActionAreaVisible && toggleActionAreaVisibility();
          updateCurrentlyEngaged(currentData?.section ? currentData.section : SectionType.DIRECTS, contactIndex);
        }}
      />
      <MainChatareaEngagement
        smallScreenVisible={ !smScreenActionAreaVisible }
        onBack={ toggleActionAreaVisibility }
        user={ user }
        currentData={ currentData }
        conversationData={ conversationData }
        setUserDraft={ setDraft }
      />
    </div>
  );
};
