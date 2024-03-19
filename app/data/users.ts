import { UserStatus } from "@/app/enums/user-status";
import { StaticImageData } from "next/image";

import profileImg1 from "@/public/assets/imgs/profiles/0.jpg";
import profileImg2 from "@/public/assets/imgs/profiles/1.jpg";
import profileImg3 from "@/public/assets/imgs/profiles/2.jpg";
import profileImg4 from "@/public/assets/imgs/profiles/3.jpg";
import profileImg5 from "@/public/assets/imgs/profiles/4.jpg";
import profileImg6 from "@/public/assets/imgs/profiles/5.jpg";
import profileImg7 from "@/public/assets/imgs/profiles/6.jpg";
import profileImg8 from "@/public/assets/imgs/profiles/7.jpg";
import profileImg9 from "@/public/assets/imgs/profiles/8.jpg";
import profileImg10 from "@/public/assets/imgs/profiles/9.jpg";
import profileImg11 from "@/public/assets/imgs/profiles/b.jpg";
import profileImg12 from "@/public/assets/imgs/profiles/c.jpg";
import profileImg13 from "@/public/assets/imgs/profiles/h.jpg";
import profileImg14 from "@/public/assets/imgs/profiles/i.jpg";
import profileImg15 from "@/public/assets/imgs/profiles/j.jpg";
import profileImg16 from "@/public/assets/imgs/profiles/k.jpg";
import profileImg17 from "@/public/assets/imgs/profiles/l.jpg";
import profileImg18 from "@/public/assets/imgs/profiles/m.jpg";
import profileImg19 from "@/public/assets/imgs/profiles/n.jpg";
import profileImg20 from "@/public/assets/imgs/profiles/o.jpg";
import profileImg21 from "@/public/assets/imgs/profiles/p.jpg";
import profileImg22 from "@/public/assets/imgs/profiles/q.jpg";
import profileImg23 from "@/public/assets/imgs/profiles/r.jpg";
import profileImg24 from "@/public/assets/imgs/profiles/s.jpg";

export interface UserInterface {
  id: number;
  email: string;
  password: string;
  name: string;
  img: StaticImageData;
  status: UserStatus;
  typingToConversationId: number | false;  // conversation id typing to, otherwise false
  lastSeenDuration: string;
  drafts: UserDraftInterface[];
  lastTalkedToConversationId: number;
}

export interface UserDraftInterface {
  conversationId: number; // other user id
  content: string;
  time: string;
}

export const users: UserInterface[] = [
  {
    id: 1,
    email: 'grennerbennet@gmail.com',
    password: '123',
    name: 'Grenner Bennet',
    img: profileImg1,
    status: UserStatus.TYPING,
    typingToConversationId: 3,
    lastSeenDuration: 'now',
    drafts: [
      {
        conversationId: 2,
        content: 'You know the fe',
        time: '10:01 AM',
      },
      {
        conversationId: 3,
        content: 'I was aski',
        time: '10:01 AM',
      },
    ],
    lastTalkedToConversationId: 4,
  },
  {
    id: 2,
    email: 'jasminehughes@gmail.com',
    password: 'dashui123avc',
    name: 'Jasmine Hughes',
    img: profileImg2,
    status: UserStatus.TYPING,
    typingToConversationId: 1,
    lastSeenDuration: 'now',
    drafts: [],
    lastTalkedToConversationId: 2,
  },
  {
    id: 3,
    email: 'miacarter@gmail.com',
    password: 'casDBH4HU',
    name: 'Mia Carter',
    img: profileImg3,
    status: UserStatus.OFFLINE,
    typingToConversationId: false,
    lastSeenDuration: '3 minutes ago',
    drafts: [],
    lastTalkedToConversationId: 2,
  },
  {
    id: 4,
    email: 'eleanorpena@gmail.com',
    password: 'dncuao1BDHS',
    name: 'Eleanor Pena',
    img: profileImg4,
    status: UserStatus.ONLINE,
    typingToConversationId: false,
    lastSeenDuration: '1 hour ago',
    drafts: [],
    lastTalkedToConversationId: 2,
  },
  {
    id: 5,
    email: 'ariasmith@gmail.com',
    password: 'dcnajU231SN',
    name: 'Aria Smith',
    img: profileImg5,
    status: UserStatus.OFFLINE,
    typingToConversationId: false,
    lastSeenDuration: '1 minute ago',
    drafts: [],
    lastTalkedToConversationId: 2,
  },
  {
    id: 6,
    email: 'lunawilliams@gmail.com',
    password: 'abcADHU2367SD',
    name: 'Luna Williams',
    img: profileImg6,
    status: UserStatus.OFFLINE,
    typingToConversationId: false,
    lastSeenDuration: '4 minutes ago',
    drafts: [],
    lastTalkedToConversationId: 2,
  },
  {
    id: 7,
    email: 'avajohnson@gmail.com',
    password: 'CNsadh164uhas',
    name: 'Ava Johnson',
    img: profileImg7,
    status: UserStatus.OFFLINE,
    typingToConversationId: false,
    lastSeenDuration: '5 hours ago',
    drafts: [],
    lastTalkedToConversationId: 2,
  },
  {
    id: 8,
    email: 'scarlettbrown@gmail.com',
    password: 'mcASDhdu89',
    name: 'Scarlett Brown',
    img: profileImg8,
    status: UserStatus.OFFLINE,
    typingToConversationId: false,
    lastSeenDuration: '3 hours ago',
    drafts: [],
    lastTalkedToConversationId: 2,
  },
  {
    id: 9,
    email: 'auroragreen@gmail.com',
    password: 'CBHasd178Ja',
    name: 'Aurora Green',
    img: profileImg9,
    status: UserStatus.OFFLINE,
    typingToConversationId: false,
    lastSeenDuration: '10 minutes ago',
    drafts: [],
    lastTalkedToConversationId: 2,
  },
  {
    id: 10,
    email: 'chloedavis@gmail.com',
    password: 'dshu89CN',
    name: 'Chloe Davis',
    img: profileImg10,
    status: UserStatus.OFFLINE,
    typingToConversationId: false,
    lastSeenDuration: '1 day ago',
    drafts: [],
    lastTalkedToConversationId: 2,
  },
  {
    id: 11,
    email: 'isabellawhite@gmail.com',
    password: 'adhu123&1!#',
    name: 'Isabella White',
    img: profileImg11,
    status: UserStatus.OFFLINE,
    typingToConversationId: false,
    lastSeenDuration: '1 minute ago',
    drafts: [],
    lastTalkedToConversationId: 2,
  },
  {
    id: 12,
    email: 'sophiarodriguez@gmail.com',
    password: 'vaksno!@$(Yas',
    name: 'Sophia Rodriguez',
    img: profileImg12,
    status: UserStatus.OFFLINE,
    typingToConversationId: false,
    lastSeenDuration: '2 hours ago',
    drafts: [],
    lastTalkedToConversationId: 2,
  },
  {
    id: 13,
    email: 'emilytaylor@gmail.com',
    password: 'VIAUG*&$!@T',
    name: 'Emily Taylor',
    img: profileImg13,
    status: UserStatus.OFFLINE,
    typingToConversationId: false,
    lastSeenDuration: '7 hours ago',
    drafts: [],
    lastTalkedToConversationId: 2,
  },
  {
    id: 14,
    email: 'gracemartinez@gmail.com',
    password: 'cauh(&!$',
    name: 'Grace Martinez',
    img: profileImg14,
    status: UserStatus.OFFLINE,
    typingToConversationId: false,
    lastSeenDuration: '3 hours ago',
    drafts: [],
    lastTalkedToConversationId: 2,
  },
  {
    id: 15,
    email: 'zoeanderson@gmail.com',
    password: 'VPAOKJOIHF91',
    name: 'Zoe Anderson',
    img: profileImg15,
    status: UserStatus.OFFLINE,
    typingToConversationId: false,
    lastSeenDuration: '3 days ago',
    drafts: [],
    lastTalkedToConversationId: 2,
  },
  {
    id: 16,
    email: 'lilythomas@gmail.com',
    password: 'DAWIUhi124',
    name: 'Lily Thomas',
    img: profileImg16,
    status: UserStatus.OFFLINE,
    typingToConversationId: false,
    lastSeenDuration: '4 days ago',
    drafts: [],
    lastTalkedToConversationId: 2,
  },
  {
    id: 17,
    email: 'lucyharris@gmail.com',
    password: 'ASDOIJH@!&#',
    name: 'Lucy Harris',
    img: profileImg17,
    status: UserStatus.OFFLINE,
    typingToConversationId: false,
    lastSeenDuration: '2 hours ago',
    drafts: [],
    lastTalkedToConversationId: 2,
  },
  {
    id: 18,
    email: 'aidenmartin@gmail.com',
    password: 'R!(*H(SAC',
    name: 'Aiden Martin',
    img: profileImg18,
    status: UserStatus.OFFLINE,
    typingToConversationId: false,
    lastSeenDuration: '2 hours ago',
    drafts: [],
    lastTalkedToConversationId: 2,
  },
  {
    id: 19,
    email: 'jasongarcia@gmail.com',
    password: 'DWQNIU!',
    name: 'Jackson Garcia',
    img: profileImg19,
    status: UserStatus.OFFLINE,
    typingToConversationId: false,
    lastSeenDuration: '8 days ago',
    drafts: [],
    lastTalkedToConversationId: 2,
  },
  {
    id: 20,
    email: 'mateowright@gmail.com',
    password: 'IGUHIQRH&*!@',
    name: 'Mateo Wright',
    img: profileImg20,
    status: UserStatus.OFFLINE,
    typingToConversationId: false,
    lastSeenDuration: '1 hour ago',
    drafts: [],
    lastTalkedToConversationId: 2,
  },
  {
    id: 21,
    email: 'leohill@gmail.com',
    password: 'haud81',
    name: 'Leo Hill',
    img: profileImg21,
    status: UserStatus.OFFLINE,
    typingToConversationId: false,
    lastSeenDuration: '40 minutes ago',
    drafts: [],
    lastTalkedToConversationId: 2,
  },
  {
    id: 22,
    email: 'hudsonking@gmail.com',
    password: 'VAONU(@!$',
    name: 'Hudson King',
    img: profileImg22,
    status: UserStatus.OFFLINE,
    typingToConversationId: false,
    lastSeenDuration: '3 hours ago',
    drafts: [],
    lastTalkedToConversationId: 2,
  },
  {
    id: 23,
    email: 'eliscott@gmail.com',
    password: 'a7s8dy81dacwf',
    name: 'Eli Scott',
    img: profileImg23,
    status: UserStatus.OFFLINE,
    typingToConversationId: false,
    lastSeenDuration: '49 minutes ago',
    drafts: [],
    lastTalkedToConversationId: 2,
  },
  {
    id: 24,
    email: 'ezrayoung@gmail.com',
    password: 'dawiuhgy>12m3',
    name: 'Ezra Young',
    img: profileImg24,
    status: UserStatus.ONLINE,
    typingToConversationId: false,
    lastSeenDuration: 'now',
    drafts: [],
    lastTalkedToConversationId: 2,
  },
];
