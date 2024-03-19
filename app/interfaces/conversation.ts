import { ConversationType } from "@/app/enums/conversation-type";
import { ConversationMessageStatus } from "@/app/enums/conversation-message-status";

export interface ConversationInterface {
  id: number;
  userIds: number[];
  initiatorUserId: number;
  type: ConversationType;
  threads: ConversationThreadInterface;
}

// Each thread is a collection of message groups from the same day / date.
export interface ConversationThreadInterface {
  [date: string]: ConversationMessageGroupInterface[];
}

// Each message group is a collection of messages from the same user.
export interface ConversationMessageGroupInterface {
  initiator?: ConversationMessageInterface[];
  respondent?: ConversationMessageInterface[];
}

export interface ConversationMessageInterface {
  status: ConversationMessageStatus;
  text: string;
  time: string;
  reactions: {
    emoji: string;
    count: number;
  }[];
}
