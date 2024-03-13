import { FiAperture, FiMessageSquare, FiPhone, FiSettings, FiUser } from "react-icons/fi";

export const logoName = 'Chatabulous';

export const logoImgPath = '/logo-2.png';

const navigationIconSize = 18;

export const navigations = [
  {
    name: 'Chats',
    path: '/',
    icon: <FiMessageSquare
      size={ navigationIconSize }
    />,
  },
  {
    name: 'Calls',
    path: '/calls',
    icon: <FiPhone
      size={ navigationIconSize }
    />,
  },
  {
    name: 'Statuses',
    path: '/statuses',
    icon: <FiAperture
      size={ navigationIconSize }
    />,
  },
  {
    name: 'Contacts',
    path: '/contacts',
    icon: <FiUser
      size={ navigationIconSize }
    />,
  },
  {
    name: 'Settings',
    path: '/settings',
    icon: <FiSettings
      size={ navigationIconSize }
    />,
  }
];
