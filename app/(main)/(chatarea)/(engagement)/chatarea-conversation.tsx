import {useState} from "react";
import {FiLock} from "react-icons/fi";
import Image, {StaticImageData} from "next/image";
import {cn} from "@/lib/utils";
import {current, currentConversation} from "@/app/(main)/(chatarea)/(engagement)/data";
import {MessageStatus} from "@/app/(main)/(chatarea)/(engagement)/enums/message-status";
import {BorderedCircleIndicator} from "@/app/_components/indicators/bordered-circle-indicator";
import {CircleIndicatorStatus} from "@/app/_components/indicators/enums/circle-indicator-status";
import {CircleIndicator} from "@/app/_components/indicators/circle-indicator";

interface ConversationDateProps {
  date: string;
}

interface ConversationMessageOtherProps {
  name: string;
  img: StaticImageData;
  msg: string;
  time: string;
  isLastOfGroup: boolean;
}

interface ConversationMessageMeProps {
  msg: string;
  msgStatus: MessageStatus;
  time: string;
  isLastOfGroup: boolean;
  isLastMessage: boolean;
}

interface ConversationMessageStatusFeedbackProps {
  status: MessageStatus;
}

const ConversationDate = ({
  date,
}: ConversationDateProps) => {
  return (
    <div
      className="flex items-center justify-center my-8"
    >
      <p
        className="py-2 px-3 rounded-full text-xs font-semibold bg-neutral-200/40 text-neutral-800"
      >
        { date }
      </p>
    </div>
  )
}

const getFeedbackIndicatorStatus = (status: MessageStatus) => {
  switch (status) {
    case MessageStatus.PENDING:
    case MessageStatus.SENT:
      return CircleIndicatorStatus.INFO;
    case MessageStatus.READ:
      return CircleIndicatorStatus.SUCCESS;
    case MessageStatus.FAILED:
      return CircleIndicatorStatus.ALERT;
  }
}

const ConversationMessageStatusFeedback = ({
 status,
}: ConversationMessageStatusFeedbackProps) => {
  return (
    <>
      {status === MessageStatus.PENDING ? (
        <BorderedCircleIndicator
          switchedOn={ true }
          status={ getFeedbackIndicatorStatus(status) }
        />
      ) : (
        <CircleIndicator
          switchedOn={ true }
          status={ getFeedbackIndicatorStatus(status) }
        />
      )}
    </>
  );
};

const ConversationMessageOther = ({
  name,
  img,
  msg,
  time,
  isLastOfGroup,
}: ConversationMessageOtherProps) => {
  return (
    <div
      className="flex items-center justify-start ml-4 my-2"
    >
      <div
        className="flex items-start"
      >
        <Image
          src={ img }
          alt=""
          width={ 100 }
          height={ 100 }
          className="w-10 h-10 rounded-full object-cover object-center mr-3"
        />
        <div
          className="flex flex-col"
        >
          <p
            className={cn(
              "max-w-[32rem] py-2.5 px-3 rounded-xl text-sm font-semibold bg-purple-200/60 text-neutral-800 selection:bg-neutral-800 selection:text-purple-200",
              isLastOfGroup ? "rounded-bl-sm" : ""
            )}
          >
            { msg }
          </p>
          {isLastOfGroup && (
            <div
              className="flex items-center mt-1 ml-2"
            >
              <p
                className="mr-2 text-xs font-semibold text-neutral-400"
              >
                { name }
              </p>
              <p
                className="text-xs font-medium text-neutral-400/60"
              >
                { time }
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

const ConversationMessageMe = ({
  msg,
  msgStatus,
  time,
  isLastOfGroup,
  isLastMessage,
}: ConversationMessageMeProps) => {
  return (
    <div
      className="flex items-center justify-end mr-4 my-2"
    >
      <div
        className="flex flex-col"
      >
        <p
          className={cn(
            "w-full max-w-[32rem] py-2.5 px-3 rounded-xl text-sm font-semibold bg-yellow-200/60 text-neutral-800 selection:bg-neutral-800 selection:text-yellow-200",
            isLastOfGroup ? "rounded-br-sm" : ""
          )}
        >
          { msg }
        </p>
        {isLastOfGroup && (
          <div
            className="flex items-center justify-between mt-1 mx-2"
          >
            <p
              className="text-xs font-medium text-neutral-400/60"
            >
              { time }
            </p>
            {isLastMessage && (
              <div
                className="flex items-center"
              >
                {msgStatus !== MessageStatus.PENDING && (
                  <div
                    className="mr-[.1rem]"
                  >
                    <ConversationMessageStatusFeedback
                      status={ msgStatus }
                    />
                  </div>
                )}
                <div>
                  <ConversationMessageStatusFeedback
                    status={ msgStatus }
                  />
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export const MainChatareaConversation = () => {
  const [chatSelected, setChatSelected] = useState<Boolean>(true);

  return (
    <div
      className="h-full flex flex-col-reverse overflow-y-auto custom-scroll"
    >
      {
        chatSelected ? (
          <div>
            {Object.keys(currentConversation).map((date: string) => {
              const thread = currentConversation[date as keyof typeof currentConversation];

              return (
                <div
                  key={ date }
                >
                  <ConversationDate
                    date={ date }
                  />
                  {thread.map((dialogue, subIndex) => (
                    <div
                      key={ subIndex }
                    >
                      {Object.keys(dialogue).map((userType: string) => {
                        const group = dialogue[userType as keyof typeof dialogue];

                        return (
                          <div
                            key={ userType }
                            className="my-4"
                          >
                            { group && (
                              group.map((msg, msgIndex) => {
                                return (
                                  <div
                                    key={ msgIndex }
                                  >
                                    {userType === 'me' ? (
                                      <ConversationMessageMe
                                        msg={ msg.text }
                                        msgStatus={ msg.status }
                                        time={ msg.time }
                                        isLastOfGroup={ msgIndex === group.length - 1 }
                                        isLastMessage={ date === Object.keys(currentConversation)[Object.keys(currentConversation).length - 1] && subIndex === thread.length - 1 && msgIndex === group.length - 1 }
                                      />
                                    ) : (
                                      <ConversationMessageOther
                                        name={ current.other.name }
                                        img={ current.other.img }
                                        msg={ msg.text }
                                        time={ msg.time }
                                        isLastOfGroup={ msgIndex === group.length - 1 }
                                      />
                                    )}
                                  </div>
                                )
                              })
                            )}
                          </div>
                        )
                      })}
                    </div>
                  ))}
                </div>
              )}
            )}
          </div>
        ) : (
          <div
            className="relative h-full flex flex-col items-center justify-center"
          >
            <p
              className="text-neutral-800 text-xl font-semibold mb-2"
            >
              Chatabulous for the fabulous
            </p>
            <p
              className="text-neutral-400 text-sm font-medium"
            >
              Select a chat to begin interacting with a conversation!
            </p>
            <div
              className="absolute bottom-12 flex items-center justify-center text-neutral-400 text-xs"
            >
              <FiLock />
              <p
                className="ml-2"
              >
                End-to-end encrypted
              </p>
            </div>
          </div>
        )
      }
    </div>
  )
}
