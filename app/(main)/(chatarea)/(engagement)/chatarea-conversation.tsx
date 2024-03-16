import { useEffect, useRef, useState} from "react";
import {FiCopy, FiCornerUpLeft, FiLock, FiPlus, FiTrash2} from "react-icons/fi";
import Image, {StaticImageData} from "next/image";
import {cn} from "@/lib/utils";
import {current, currentConversation, messageActionMenuActions} from "@/app/(main)/(chatarea)/(engagement)/data";
import {MessageStatus} from "@/app/(main)/(chatarea)/(engagement)/enums/message-status";
import {BorderedCircleIndicator} from "@/app/_components/indicators/bordered-circle-indicator";
import {CircleIndicatorStatus} from "@/app/_components/indicators/enums/circle-indicator-status";
import {CircleIndicator} from "@/app/_components/indicators/circle-indicator";
import {useClickOutside} from "@/app/_hooks/useClickOutside";
import {Emoji, recommended} from "@/app/_components/icons/emojis";

interface DateProps {
  date: string;
}

interface MessageOtherProps {
  name: string;
  img: StaticImageData;
  msg: string;
  time: string;
  reactions: {emoji: string, count: number}[] | [];
  isLastOfGroup: boolean;
  disableScroll: (active: boolean) => void;
}

interface MessageMeProps {
  msg: string;
  msgStatus: MessageStatus;
  time: string;
  reactions: {emoji: string, count: number}[] | [];
  isLastOfGroup: boolean;
  isLastMessage: boolean;
  disableScroll: (active: boolean) => void;
}

interface MessageStatusFeedbackProps {
  status: MessageStatus;
}

interface MessageActionMenuProps {
  senderType: 'other' | 'me';
  setShow: (show: Boolean) => void;
  disableScroll: (active: boolean) => void;
  meSentStatus?: MessageStatus;
}

const ConversationDate = ({
  date,
}: DateProps) => {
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

const MessageStatusFeedback = ({
 status,
}: MessageStatusFeedbackProps) => {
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

const MessageOther = ({
  name,
  img,
  msg,
  time,
  reactions,
  isLastOfGroup,
  disableScroll,
}: MessageOtherProps) => {
  const [showMenu, setShowMenu] = useState<Boolean>(false);

  const handleMsgAction = (e: React.MouseEvent<HTMLParagraphElement>) => {
    e.preventDefault();
    setShowMenu(true);
    disableScroll(true);
  }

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
          <div
            className="relative"
          >
            <div
              onContextMenu={ handleMsgAction }
              className={cn(
                "max-w-[32rem] py-2.5 px-3 rounded-xl text-sm font-semibold " +
                "bg-purple-200/60 text-neutral-800 selection:bg-neutral-800 selection:text-purple-200",
                isLastOfGroup ? "rounded-bl-sm" : "",
                msg === '' ? "w-14" : ""
              )}
            >
              <p>
                { msg === '' ? (
                  <div
                    className="h-[1.2rem] flex items-center justify-between"
                  >
                    {Array.from({ length: 3 }).map((_, index) => (
                      <div
                        key={ index }
                        className={cn(
                          "w-2 h-2 bg-purple-300 rounded-full animate-bubble-typing transition-colors",
                          index === 1 ? "delay-150" : "",
                          index === 2 ? "delay-300" : "",
                        )}
                      />
                    ))}
                  </div>
                ): (
                  msg
                )}
              </p>
              {reactions.length > 0 && (
                <div
                  className="text-right mt-2"
                >
                  {reactions.map((reaction, index) => (
                    <span
                      key={ index }
                      className="inline-block mx-[.1rem] p-1 rounded-lg bg-purple-300/60 cursor-pointer"
                    >
                  { reaction.emoji }
                </span>
                  ))}
                </div>
              )}
            </div>
            {msg !== '' && showMenu && (
              <MessageActionMenu
                senderType="other"
                setShow={ setShowMenu }
                disableScroll={ disableScroll }
              />
            )}
          </div>
          {time !== '' && (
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

const MessageMe = ({
  msg,
  msgStatus,
  time,
  reactions,
  isLastOfGroup,
  isLastMessage,
  disableScroll,
}: MessageMeProps) => {
  const [showMenu, setShowMenu] = useState<Boolean>(false);

  const handleMsgAction = (e: React.MouseEvent<HTMLParagraphElement>) => {
    e.preventDefault();
    setShowMenu(true);
    disableScroll(true);
  }

  return (
    <div
      className="flex items-center justify-end mr-4 my-2"
    >
      <div
        className="flex flex-col"
      >
        <div
          className="relative"
        >
          <div
            onContextMenu={ handleMsgAction }
            className={cn(
              "max-w-[32rem] py-2.5 px-3 rounded-xl text-sm font-semibold " +
              "bg-yellow-200/60 text-neutral-800 selection:bg-neutral-800 selection:text-yellow-200",
              isLastOfGroup ? "rounded-br-sm" : ""
            )}
          >
            <p>
              { msg }
            </p>
            {reactions.length > 0 && (
              <div
                className="text-right mt-2"
              >
                {reactions.map((reaction, index) => (
                  <span
                    key={ index }
                    className="inline-block mx-1 p-1 rounded-lg bg-yellow-300/60 cursor-pointer"
                  >
                      { reaction.emoji }
                    </span>
                ))}
              </div>
            )}
          </div>
          {showMenu && (
            <MessageActionMenu
              senderType="me"
              setShow={ setShowMenu }
              disableScroll={ disableScroll }
              meSentStatus={ msgStatus }
            />
          )}
        </div>
        {time !== '' && (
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
                    <MessageStatusFeedback
                      status={ msgStatus }
                    />
                  </div>
                )}
                <div>
                  <MessageStatusFeedback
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

const MessageActionMenu = ({
  senderType,
  setShow,
  disableScroll,
  meSentStatus,
}: MessageActionMenuProps) => {
  const ref = useRef<HTMLDivElement>(null);

  useClickOutside(ref, () => {
    setShow(false);
    disableScroll(false);
  });

  return (
    <div
      ref={ ref }
      className={cn(
        "absolute w-64 z-50 rounded-lg bg-neutral-100",
        senderType === 'other' ? "-top-36 left-0" : "-top-44 right-0",
      )}
    >
      <div
        className="flex items-center p-2 border-b border-neutral-200"
      >
        {recommended.map((emoji, index) => {
          return (
            <Emoji
              key={ index }
              item={ emoji }
            />
          )}
        )}
        <div
          className="w-8 h-8 ml-1 flex items-center justify-center rounded-full text-lg
          bg-neutral-200/60 cursor-pointer"
        >
          <FiPlus
            size={ 18 }
          />
        </div>
      </div>
      <div>
        {Object.keys(messageActionMenuActions).map((senderTypeKey) => {
          const actions = messageActionMenuActions[senderTypeKey as keyof typeof messageActionMenuActions];

          return (
            <div
              key={ senderTypeKey }
            >
              {actions.map((action, index) => {
                return senderType === senderTypeKey && (
                  <div
                    key={ index }
                    className="flex items-center m-2 p-1 rounded-md text-[.8rem] font-medium hover:bg-neutral-200/60 cursor-default"
                  >
                    <div
                      className="ml-1 mr-2"
                    >
                      { action.icon }
                    </div>
                    <div>
                      {index === 2 ? (
                        meSentStatus === MessageStatus.READ ? (
                          `${action.label} for me`
                        ) : (
                          `${action.label} for everyone`
                        )
                      ) : (
                        action.label
                      )}
                    </div>
                  </div>
                )}
              )}
            </div>
          )}
        )}
      </div>
    </div>
  )
};

export const MainChatareaConversation = () => {
  const ref = useRef<HTMLDivElement>(null);

  const [chatSelected, setChatSelected] = useState<Boolean>(true);
  const [actionMenuActive, setActionMenuActive] = useState<Boolean>(false);

  useEffect(() => {
    if (actionMenuActive) {
      const disableScroll = (e: WheelEvent) => {
        e.preventDefault();
      };

      document.addEventListener('wheel', disableScroll, { passive: false });

      return () => {
        document.removeEventListener('wheel', disableScroll);
      };
    }
  }, [actionMenuActive]);

  return (
    <div
      ref={ ref }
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
                              group.map((msg, groupMsgIndex) => {
                                const prevMsg = group[groupMsgIndex - 1];
                                const nextMsg = group[groupMsgIndex + 1];

                                return (
                                  <div
                                    key={ groupMsgIndex }
                                  >
                                    {userType === 'me' ? (
                                      <MessageMe
                                        msg={ msg.text }
                                        msgStatus={ msg.status }
                                        // check if time is the same as the next time
                                        time={ msg.time === nextMsg?.time ? '' : msg.time }
                                        reactions={ msg.reactions }
                                        isLastOfGroup={ groupMsgIndex === group.length - 1 }
                                        isLastMessage={ date === Object.keys(currentConversation)[Object.keys(currentConversation).length - 1] && subIndex === thread.length - 1 && groupMsgIndex === group.length - 1 }
                                        disableScroll={ setActionMenuActive }
                                      />
                                    ) : (
                                      <MessageOther
                                        name={ current.other.name }
                                        img={ current.other.img }
                                        msg={ msg.text }
                                        // check if time is the same as the next time
                                        time={ msg.time === nextMsg?.time ? '' : msg.time }
                                        reactions={ msg.reactions }
                                        isLastOfGroup={ groupMsgIndex === group.length - 1 }
                                        disableScroll={ setActionMenuActive }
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
