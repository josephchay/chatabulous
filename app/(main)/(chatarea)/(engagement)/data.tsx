import {
  FiBarChart2,
  FiCamera,
  FiCopy,
  FiCornerUpLeft,
  FiFile,
  FiImage,
  FiPenTool,
  FiTrash2,
  FiUsers
} from "react-icons/fi";

export { default as placeholderAvatar } from "@/public/assets/imgs/profiles/placeholder.jpg";

export const messageActionMenuActions = {
  other: [
    {
      icon: <FiCornerUpLeft
        size={ 16 }
      />,
      label: "Reply",
    },
    {
      icon: <FiCopy
        size={ 16 }
      />,
      label: "Copy",
    },
  ],
  me: [
    {
      icon: <FiCornerUpLeft
        size={ 16 }
      />,
      label: "Reply",
    },
    {
      icon: <FiCopy
        size={ 16 }
      />,
      label: "Copy",
    },
    {
      icon: <FiTrash2
        size={ 16 }
      />,
      label: "Delete",
    },
  ],
};

export const inputField = {
  placeholder: 'Type a message...',
  minRows: 1,
  maxRows: 4,
  autoFocus: true,
}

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
