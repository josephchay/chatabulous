import {useEffect, useRef, useState} from "react";
import {FiMic, FiPaperclip, FiSmile} from "react-icons/fi";
import TextareaAutosize from "react-textarea-autosize";

import { attachmentItems, inputField } from "@/app/(main)/(chatarea)/(engagement)/data";
import { Emoji, EmojiRow, standard } from "@/app/_components/icons/emojis";
import { useClickOutside } from "@/app/hooks/useClickOutside";
import useBetterMediaQuery from "@/app/hooks/useBetterMediaQuery";
import { Catalogue } from "@/app/_components/lists/catalogue";
import { ConversationInfoInterface } from "@/app/interfaces/conversation-info";
import { UserDraftInterface } from "@/app/data/users";
import { getFormatted12HourTime } from "@/app/utils/datetime";

interface EmojiMenuProps {
  items: string[];
  countPerRow: number;
  setOpen: (open: boolean) => void;
}

interface ChatareaFormInterface {
  currentData?: ConversationInfoInterface;
  hasDraft: boolean;
  setDraft: (draft: UserDraftInterface) => void;
}

const EmojiMenu = ({
  items,
  countPerRow,
  setOpen,
}: EmojiMenuProps) => {
  const ref = useRef<HTMLDivElement>(null);

  useClickOutside(ref, () => {
    setOpen(false);
  });

  return (
    <div
      ref={ ref }
      className="h-60 w-[24rem] lg:w-[24.4rem] absolute bottom-14 overflow-y-auto custom-scroll rounded-lg bg-neutral-100 py-2 pl-2 pr-0 select-none"
    >
      {items.reduce((acc: JSX.Element[][], emoji: string, index: number) => {
        const groupIndex = Math.floor(index / countPerRow);
        if (!acc[groupIndex]) {
          acc[groupIndex] = [];
        }
        acc[groupIndex].push(
          <Emoji
            key={ index }
            item={ emoji }
          />
        );
        return acc;
      }, []).map((emojiSet: Array<JSX.Element>, index: number) => (
        <EmojiRow
          key={ index }
          items={ emojiSet }
        />
      ))}
    </div>
  )
}

export const MainChatareaForm = ({
  currentData,
  hasDraft,
  setDraft,
}: ChatareaFormInterface) => {
  const isLgScreen = useBetterMediaQuery('(min-width: 1024px)');

  const [actionIconSize, setActionIconSize] = useState(18);

  const [textareaEmpty, setTextareaEmpty] = useState(true);
  const [textareaValue, setTextareaValue] = useState('');
  const [emojiMenuOpen, setEmojiMenuOpen] = useState(false);
  const [attachmentMenuOpen, setAttachmentMenuOpen] = useState(false);
  const [voiceRecording, setVoiceRecording] = useState(false);

  useEffect(() => {
    if (hasDraft) {
      setTextareaEmpty(false);
    }
  }, [hasDraft]);

  useEffect(() => {
    if (isLgScreen) {
      setActionIconSize(18);
    } else {
      setActionIconSize(16);
    }
  }, [isLgScreen]);

  useEffect(() => {
    if (currentData) {
      const draftContent = currentData?.initiator.draftContent;

      if (draftContent) {
        setTextareaValue(draftContent);
      }
    }
  }, [currentData]);

  const handleTextareaChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const targetValue = e.target.value;

    setTextareaEmpty(targetValue === '');

    if (currentData) {
      setDraft({
        conversationId: currentData.respondent.id,
        content: targetValue,
        time: getFormatted12HourTime(),
      });
    }
  }

  const toggleEmojiMenu = () => {
    setEmojiMenuOpen(!emojiMenuOpen);
    if (attachmentMenuOpen) {
      setAttachmentMenuOpen(false);
    }
  }

  const toggleAttachmentMenu = () => {
    setAttachmentMenuOpen(!attachmentMenuOpen);
    if (emojiMenuOpen) {
      setEmojiMenuOpen(false);
    }
  }

  const recordVoice = () => {
    // setVoiceRecording(true);
  }

  return (
    <div
      className="flex items-center justify-center text-xs"
    >
      <div
        className="relative flex items-end justify-center w-full mb-3 mx-3 rounded-xl bg-neutral-100"
      >
        <div>
          <div
            onClick={ toggleEmojiMenu }
            className="ml-2.5 my-2 p-1.5 rounded-md hover:bg-neutral-200/60"
          >
            <FiSmile
              size={ actionIconSize }
              className="text-neutral-800"
            />
          </div>
          {emojiMenuOpen && (
            <EmojiMenu
              items={ standard }
              countPerRow={ 10 }
              setOpen={ setEmojiMenuOpen }
            />
          )}
        </div>
        <div>
          <div
            onClick={ toggleAttachmentMenu }
            className="my-2 p-1.5 rounded-md hover:bg-neutral-200/60"
          >
            <FiPaperclip
              size={ actionIconSize }
              className="text-neutral-800"
            />
          </div>
          {attachmentMenuOpen && (
            <div
              className="absolute bottom-14"
            >
              <Catalogue
                isOpen={ attachmentMenuOpen }
                setIsOpen={ setAttachmentMenuOpen }
                items={ attachmentItems }
              />
            </div>
          )}
        </div>
        <TextareaAutosize
          placeholder={ inputField.placeholder }
          value={ textareaValue }
          autoFocus={ inputField.autoFocus }
          maxRows={ inputField.maxRows }
          onChange={ handleTextareaChange }
          className="w-full scrollbar-invisible text-xs im:text-[.8rem] resize-none outline-none font-semibold bg-neutral-100 text-neutral-800 py-4 pl-2 pr-3"
        />
        {textareaEmpty ? (
          <div
            className="my-2 mr-3 p-1.5 rounded-md hover:bg-neutral-200/60"
          >
            <FiMic
              size={ actionIconSize }
              onClick={ recordVoice }
              className="text-neutral-800"
            />
          </div>
          ) : (
          <button
            type="button"
            className="my-2 mr-3 py-2 px-4 rounded-lg font-semibold bg-neutral-800 text-neutral-50"
          >
            Send
          </button>
        )}
      </div>
    </div>
  );
};
