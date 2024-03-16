import { MessageStatus } from "@/app/(main)/(chatarea)/(engagement)/enums/message-status";
import profileImg1 from "@/public/assets/imgs/profiles/0.jpg";
import {FiBarChart2, FiCamera, FiFile, FiImage, FiPenTool, FiUsers} from "react-icons/fi";

export const current = {
  section: 'Directs',
  other: {
    name: 'Olivia Bennet',
    img: profileImg1,
    lastSeen: 'Online',
  },
  me: {
    draftText: '',
  }
};

export const currentConversation = {
  'Monday, February 18th': [
    {
      other: [
        {
          status: MessageStatus.READ,
          text: 'Hey, have you tried the new chat application called "Chatabulous"?',
          time: '10:30 AM',
        },
      ],
    },
    {
      me: [
        {
          status: MessageStatus.READ,
          text: ' Yeah, I just started using it, and it\'s seriously amazing! The interface is so clean and user-friendly.',
          time: '10:32 AM',
        },
      ],
    },
    {
      other: [
        {
          status: MessageStatus.READ,
          text: 'Right? I love how intuitive it is. I was able to navigate through different chats effortlessly.',
          time: '10:34 AM',
        },
      ],
    },
    {
      me: [
        {
          status: MessageStatus.READ,
          text: 'And the customization options are on point! You can choose themes, set unique chat backgrounds, and even customize the chat bubbles.',
          time: '10:34 AM',
        },
      ],
    },
    {
      other: [
        {
          status: MessageStatus.READ,
          text: 'Absolutely! It makes chatting so much more fun and personalized. Plus, the icons and stickers collection is extensive.',
          time: '10:34 AM',
        },
      ],
    },
    {
      me: [
        {
          status: MessageStatus.READ,
          text: 'Oh, and the end-to-end encryption feature gives me peace of mind. Security is a top priority for me.',
          time: '10:35 AM',
        },
      ],
    },
    {
      other: [
        {
          status: MessageStatus.READ,
          text: 'I couldn\'t agree more. It\'s great to have a platform where we can chat securely. And the notifications are timely too!',
          time: '10:35 AM',
        },
      ],
    },
    {
      me: [
        {
          status: MessageStatus.READ,
          text: 'Chatabulous has definitely made my communication smoother and more enjoyable. I can\'t imagine going back to my old chat apps now.',
          time: '10:36 AM',
        },
      ],
    },
    {
      other: [
        {
          status: MessageStatus.READ,
          text: 'Same here. It\'s a game-changer for sure. I\'m glad we both made the switch!',
          time: '10:38 AM',
        },
      ],
    }
  ],
  'Wednesday, February 20th': [
    {
      me: [
        {
          status: MessageStatus.SENT,
          text: 'Hey Olivia',
          time: '10:36 AM',
        },
        {
          status: MessageStatus.SENT,
          text: 'How are you doing today?',
          time: '10:36 AM',
        },
      ]
    }
  ],
};

export const attachmentItems = [
  {
    icon: <FiImage
      size={ 16 }
    />,
    label: 'Photos & Videos',
  },
  {
    icon: <FiCamera
      size={ 16 }
    />,
    label: 'Camera',
  },
  {
    icon: <FiFile
      size={ 16 }
    />,
    label: 'Documents',
  },
  {
    icon: <FiUsers
      size={ 16 }
    />,
    label: 'Contacts',
  },
  {
    icon: <FiBarChart2
      size={ 16 }
    />,
    label: 'Poll',
  },
  {
    icon: <FiPenTool
      size={ 16 }
    />,
    label: 'Drawing',
  }
];
