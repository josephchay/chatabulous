import {FiMic, FiPaperclip, FiSmile} from "react-icons/fi";
import TextareaAutosize from "react-textarea-autosize";

import {attachmentItems, current} from "@/app/(main)/(chatarea)/(engagement)/data";
import { emojis } from "@/app/_components/icons/emojis";
import {useEffect, useRef, useState} from "react";
import {useClickOutside} from "@/app/_hooks/useClickOutside";

interface EmojiProps {
  item: string;
}

interface EmojiRowProps {
  items: JSX.Element[];
}

interface EmojiMenuProps {
  items: string[];
  countPerRow: number;
  setOpen: (open: boolean) => void;
}

interface AttachmentMenuProps {
  items:  {icon: JSX.Element, label: string}[];
  setOpen: (open: boolean) => void;
}

interface AttachmentProps {
  icon: JSX.Element;
  label: string;
}

const Emoji = ({
  item,
}: EmojiProps) => {
  return (
    <div
      className="w-9 h-9 text-center leading-8 rounded-md text-lg
      hover:bg-neutral-200/60 cursor-default"
    >
      <p>
        { item }
      </p>
    </div>
  );
}

const EmojiRow = ({
  items,
}: EmojiRowProps) => {
  return(
    <div
      className="flex"
    >
      { items }
    </div>
  )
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
      className="h-60 w-[25rem] absolute bottom-14 overflow-y-auto custom-scroll rounded-lg bg-neutral-100 p-3 select-none"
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

const Attachment = ({
  icon,
  label,
}: AttachmentProps) => {
  return (
    <div
      className="flex items-center justify-start p-2 rounded-md text-[.9rem] hover:bg-neutral-200/60 cursor-default"
    >
      <div
        className="mr-2"
      >
        { icon }
      </div>
      <div>
        { label }
      </div>
    </div>
  )
}

const AttachmentMenu = ({
  items,
  setOpen,
}: AttachmentMenuProps) => {
  const ref = useRef<HTMLDivElement>(null);

  useClickOutside(ref, () => {
    setOpen(false);
  });

  return (
    <div
      ref={ ref }
      className="absolute bottom-14 flex flex-col rounded-lg p-3 bg-neutral-100 select-none"
    >
      {items.map((item: { icon: JSX.Element, label: string }, index: number) => (
        <Attachment
          key={ index }
          icon={ item.icon }
          label={ item.label }
        />
      ))}
    </div>
  )
}

export const MainChatareaForm = () => {
  const [textareaEmpty, setTextareaEmpty] = useState(true);
  const [emojiMenuOpen, setEmojiMenuOpen] = useState(false);
  const [attachmentMenuOpen, setAttachmentMenuOpen] = useState(false);
  const [voiceRecording, setVoiceRecording] = useState(false);

  const handleTextareaChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setTextareaEmpty(e.target.value === '');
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
      className="flex items-center justify-center text-neutral-400 text-xs"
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
              size={ 18 }
            />
          </div>
          {emojiMenuOpen && (
            <EmojiMenu
              items={ emojis }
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
              size={ 18 }
            />
          </div>
          {attachmentMenuOpen && (
            <AttachmentMenu
              items={ attachmentItems }
              setOpen={ setAttachmentMenuOpen }
            />
          )}
        </div>
        <TextareaAutosize
          placeholder="Type a message..."
          defaultValue={ current.me.draftText }
          autoFocus={ true }
          maxRows={ 4 }
          onChange={ handleTextareaChange }
          className="w-full scrollbar-invisible text-[.8rem] resize-none outline-none font-semibold bg-neutral-100 rounded-xl text-neutral-800 py-4 pl-2 pr-3"
        />
        {textareaEmpty ? (
          <div
            className="my-2 mr-3 p-1.5 rounded-md hover:bg-neutral-200/60"
          >
            <FiMic
              size={ 18 }
              onClick={ recordVoice }
              className=""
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
