import {FiCheckCircle, FiFileText, FiHash, FiSend} from "react-icons/fi";

import profileImg1 from '../../../../public/assets/imgs/profiles/0.jpg';
import profileImg2 from '../../../../public/assets/imgs/profiles/1.jpg';
import profileImg3 from '../../../../public/assets/imgs/profiles/2.jpg';
import profileImg4 from '../../../../public/assets/imgs/profiles/3.jpg';
import profileImg5 from '../../../../public/assets/imgs/profiles/4.jpg';
import profileImg6 from '../../../../public/assets/imgs/profiles/5.jpg';
import profileImg7 from '../../../../public/assets/imgs/profiles/6.jpg';
import profileImg8 from '../../../../public/assets/imgs/profiles/7.jpg';
import profileImg9 from '../../../../public/assets/imgs/profiles/8.jpg';
import profileImg10 from '../../../../public/assets/imgs/profiles/9.jpg';
import profileImg11 from '../../../../public/assets/imgs/profiles/b.jpg';
import profileImg12 from '../../../../public/assets/imgs/profiles/c.jpg';
import profileImg13 from '../../../../public/assets/imgs/profiles/h.jpg';
import profileImg14 from '../../../../public/assets/imgs/profiles/i.jpg';
import profileImg15 from '../../../../public/assets/imgs/profiles/j.jpg';
import profileImg16 from '../../../../public/assets/imgs/profiles/k.jpg';
import profileImg17 from '../../../../public/assets/imgs/profiles/l.jpg';
import profileImg18 from '../../../../public/assets/imgs/profiles/m.jpg';
import profileImg19 from '../../../../public/assets/imgs/profiles/n.jpg';
import profileImg20 from '../../../../public/assets/imgs/profiles/o.jpg';
import profileImg21 from '../../../../public/assets/imgs/profiles/p.jpg';
import profileImg22 from '../../../../public/assets/imgs/profiles/q.jpg';
import profileImg23 from '../../../../public/assets/imgs/profiles/r.jpg';
import profileImg24 from '../../../../public/assets/imgs/profiles/s.jpg';

const sectionIconSize = 18;

export const sections = [
  {
    name: 'Channels',
    icon: <FiHash
      size={ sectionIconSize }
    />,
    active: false,
  },
  {
    name: 'Directs',
    icon: <FiSend
      size={ sectionIconSize }
    />,
    active: true,
  },
  {
    name: 'Drafts',
    icon: <FiFileText
      size={ sectionIconSize }
    />,
    active: false,
  },
  {
    name: 'Unread',
    icon: <FiCheckCircle
      size={ sectionIconSize }
    />,
    active: false,
  }
];

export const currentlyEngaged = {
  section: 'Directs',
  name: 'Olivia Bennet',
  img: profileImg1,
  lastSeen: 'Online',
};

export const recent = [
  {
    name: 'Olivia Bennet',
    img: profileImg1,
    lastTalked: true,
  },
  {
    name: 'Jasmine Hughes',
    img: profileImg2,
    lastTalked: false,
  },
  {
    name: 'Mia Carter',
    img: profileImg3,
    lastTalked: false,
  },
  {
    name: 'Eleanor Pena',
    img: profileImg4,
    lastTalked: false,
  },
  {
    name: 'Aria Smith',
    img: profileImg5,
    lastTalked: false,
  },
  {
    name: 'Luna Williams',
    img: profileImg6,
    lastTalked: false,
  },
  {
    name: 'Ava Johnson',
    img: profileImg7,
    lastTalked: false,
  },
  {
    name: 'Scarlett Brown',
    img: profileImg8,
    lastTalked: false,
  },
  {
    name: 'Aurora Green',
    img: profileImg9,
    lastTalked: false,
  },
  {
    name: 'Chloe Davis',
    img: profileImg10,
    lastTalked: false,
  },
  {
    name: 'Isabella White',
    img: profileImg11,
    lastTalked: false,
  },
  {
    name: 'Sophia Rodriguez',
    img: profileImg12,
    lastTalked: false,
  },
  {
    name: 'Emily Taylor',
    img: profileImg13,
    lastTalked: false,
  },
  {
    name: 'Grace Martinez',
    img: profileImg14,
    lastTalked: false,
  },
  {
    name: 'Zoe Anderson',
    img: profileImg15,
    lastTalked: false,
  },
  {
    name: 'Lily Thomas',
    img: profileImg16,
    lastTalked: false,
  },
  {
    name: 'Lucy Harris',
    img: profileImg17,
    lastTalked: false,
  },
  {
    name: 'Aiden Martin',
    img: profileImg18,
    lastTalked: false,
  },
  {
    name: 'Jackson Garcia',
    img: profileImg19,
    lastTalked: false,
  },
  {
    name: 'Mateo Wright',
    img: profileImg20,
    lastTalked: false,
  },
  {
    name: 'Leo Hill',
    img: profileImg21,
    lastTalked: false,
  },
  {
    name: 'Hudson King',
    img: profileImg22,
    lastTalked: false,
  },
  {
    name: 'Eli Scott',
    img: profileImg23,
    lastTalked: false,
  },
  {
    name: 'Ezra Young',
    img: profileImg24,
    lastTalked: false,
  }
];
