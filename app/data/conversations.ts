import { ConversationMessageStatus } from "@/app/enums/conversation-message-status";
import { ConversationType } from "@/app/enums/conversation-type";
import { ConversationInterface } from "@/app/interfaces/conversation";

/**
 * Conversations data.
 *
 * Each conversation has 1 initiator and 1 or more respondents.
 * The initiator is the user who started the conversation.
 * The respondent(s) is/are the users who are part of the conversation.
 */
export const conversations: ConversationInterface[] = [
  {
    id: 1,
    userIds: [1, 2],
    initiatorUserId: 2,
    type: ConversationType.DIRECTS,
    threads: {
      '03-05-2024': [
        {
          respondent: [
            {
              status: ConversationMessageStatus.READ,
              text: 'Hey, have you tried the new chat application called Chatabulous?',
              time: '10:30 AM',
              reactions: [
                {
                  emoji: '👍',
                  count: 1,
                },
                {
                  emoji: '😍',
                  count: 1,
                },
              ],
            },
          ],
        },
        {
          initiator: [
            {
              status: ConversationMessageStatus.READ,
              text: ' Yeah, I just started using it, and it\'s seriously amazing! The interface is so clean and user-friendly.',
              time: '10:32 AM',
              reactions: [],
            },
          ],
        },
        {
          respondent: [
            {
              status: ConversationMessageStatus.READ,
              text: 'Right? I love how intuitive it is. I was able to navigate through different chats effortlessly.',
              time: '10:34 AM',
              reactions: [],
            },
          ],
        },
        {
          initiator: [
            {
              status: ConversationMessageStatus.READ,
              text: 'And the customization options are on point! You can choose themes, set unique chat backgrounds, and even customize the chat bubbles.',
              time: '10:34 AM',
              reactions: [],
            },
          ],
        },
        {
          respondent: [
            {
              status: ConversationMessageStatus.READ,
              text: 'Absolutely! It makes chatting so much more fun and personalized. Plus, the icons and stickers collection is extensive.',
              time: '10:34 AM',
              reactions: [],
            },
          ],
        },
        {
          initiator: [
            {
              status: ConversationMessageStatus.READ,
              text: 'Oh, and the end-to-end encryption feature gives me peace of mind. Security is a top priority for me.',
              time: '10:35 AM',
              reactions: [],
            },
          ],
        },
        {
          respondent: [
            {
              status: ConversationMessageStatus.READ,
              text: 'I couldn\'t agree more. It\'s great to have a platform where we can chat securely. And the notifications are timely too!',
              time: '10:35 AM',
              reactions: [],
            },
          ],
        },
        {
          initiator: [
            {
              status: ConversationMessageStatus.READ,
              text: 'Chatabulous has definitely made my communication smorespondent and more enjoyable. I can\'t imagine going back to my old chat apps now.',
              time: '10:36 AM',
              reactions: [
                {
                  emoji: '😊',
                  count: 1,
                },
              ],
            },
          ],
        },
        {
          respondent: [
            {
              status: ConversationMessageStatus.READ,
              text: 'Same here. It\'s a game-changer for sure. I\'m glad we both made the switch!',
              time: '10:38 AM',
              reactions: [],
            },
          ],
        },
      ],
      '03-10-2024': [
        {
          initiator: [
            {
              status: ConversationMessageStatus.READ,
              text: 'Hey Grenner',
              time: '10:36 AM',
              reactions: [],
            },
            {
              status: ConversationMessageStatus.READ,
              text: 'How are you doing today?',
              time: '10:36 AM',
              reactions: [],
            },
          ],
        },
        {
          respondent: [
            {
              status: ConversationMessageStatus.READ,
              text: 'Hey! I\'m doing great, thanks for asking. How about you?',
              time: '10:38 AM',
              reactions: [],
            },
          ],
        },
      ],
    },
  },
  {
    id: 2,
    userIds: [1, 7],
    initiatorUserId: 7,
    type: ConversationType.DIRECTS,
    threads: {
      '03-07-2024': [
        {
          respondent: [
            {
              status: ConversationMessageStatus.READ,
              text: 'Hey there! Have you heard about Chatabulous?',
              time: '11:00 AM',
              reactions: [],
            },
          ],
        },
        {
          initiator: [
            {
              status: ConversationMessageStatus.READ,
              text: 'Yes, I have! It\'s a fantastic chat application with tons of cool features.',
              time: '11:02 AM',
              reactions: [],
            },
          ],
        },
        {
          respondent: [
            {
              status: ConversationMessageStatus.READ,
              text: 'Absolutely! I love how intuitive it is to use. The interface is sleek and modern.',
              time: '11:05 AM',
              reactions: [],
            },
          ],
        },
        {
          initiator: [
            {
              status: ConversationMessageStatus.READ,
              text: 'And the customization options are endless! You can personalize your chats with themes, backgrounds, and stickers.',
              time: '11:07 AM',
              reactions: [],
            },
          ],
        },
        {
          respondent: [
            {
              status: ConversationMessageStatus.READ,
              text: 'Plus, the security features like end-to-end encryption give me peace of mind while chatting.',
              time: '11:10 AM',
              reactions: [],
            },
          ],
        },
        {
          initiator: [
            {
              status: ConversationMessageStatus.READ,
              text: 'Absolutely! It\'s great to have a chat platform that prioritizes user privacy and security.',
              time: '11:12 AM',
              reactions: [],
            },
          ],
        },
        {
          respondent: [
            {
              status: ConversationMessageStatus.READ,
              text: 'Chatabulous has definitely made chatting more enjoyable and secure. It\'s my go-to chat app now!',
              time: '11:15 AM',
              reactions: [],
            },
          ],
        },
      ],
    },
  },
  {
    id: 3,
    userIds: [1, 3],
    initiatorUserId: 1,
    type: ConversationType.DIRECTS,
    threads: {
      '03-08-2024': [
        {
          respondent: [
            {
              status: ConversationMessageStatus.READ,
              text: 'Hey! Did you get a chance to check out Chatabulous?',
              time: '3:00 PM',
              reactions: [],
            },
          ],
        },
        {
          initiator: [
            {
              status: ConversationMessageStatus.READ,
              text: 'Yes, I did! I love the seamless interface and the variety of themes available.',
              time: '3:05 PM',
              reactions: [],
            },
          ],
        },
        {
          respondent: [
            {
              status: ConversationMessageStatus.READ,
              text: 'That\'s great! I also appreciate the quick response time and notification features.',
              time: '3:10 PM',
              reactions: [],
            },
          ],
        },
        {
          initiator: [
            {
              status: ConversationMessageStatus.READ,
              text: 'Absolutely! It makes communication so much easier and enjoyable.',
              time: '3:15 PM',
              reactions: [],
            },
          ],
        },
      ],
      '03-09-2024': [
        {
          respondent: [
            {
              status: ConversationMessageStatus.READ,
              text: 'Good morning! How was your day yesterday?',
              time: '9:00 AM',
              reactions: [],
            },
          ],
        },
        {
          initiator: [
            {
              status: ConversationMessageStatus.SENT,
              text: 'Hey! My day was good, thanks for asking. How about yours?',
              time: '9:10 AM',
              reactions: [],
            },
          ],
        },
      ],
    },
  },
  {
    id: 4,
    userIds: [1, 4],
    initiatorUserId: 4,
    type: ConversationType.DIRECTS,
    threads: {
      '03-10-2024': [
        {
          respondent: [
            {
              status: ConversationMessageStatus.READ,
              text: 'Hey! Have you tried out Chatabulous yet?',
              time: '9:30 AM',
              reactions: [],
            },
          ],
        },
        {
          initiator: [
            {
              status: ConversationMessageStatus.READ,
              text: 'Yes, I have! It\'s amazing how customizable it is. I love the variety of chat themes.',
              time: '9:35 AM',
              reactions: [],
            },
          ],
        },
        {
          respondent: [
            {
              status: ConversationMessageStatus.READ,
              text: 'Definitely! And the security features give me peace of mind while chatting.',
              time: '9:40 AM',
              reactions: [],
            },
          ],
        },
      ],
    },
  },
  {
    id: 5,
    userIds: [2, 10],
    initiatorUserId: 10,
    type: ConversationType.DIRECTS,
    threads: {
      '03-12-2024': [
        {
          respondent: [
            {
              status: ConversationMessageStatus.READ,
              text: 'Hey! Just wanted to recommend Chatabulous. It\'s been great for me!',
              time: '11:00 AM',
              reactions: [],
            },
          ],
        },
        {
          initiator: [
            {
              status: ConversationMessageStatus.READ,
              text: 'Thanks for the recommendation! I\'ll check it out for sure.',
              time: '11:05 AM',
              reactions: [],
            },
          ],
        },
        {
          respondent: [
            {
              status: ConversationMessageStatus.READ,
              text: 'You won\'t regret it! It\'s made chatting so much more enjoyable for me.',
              time: '11:10 AM',
              reactions: [],
            },
          ],
        },
      ],
    },
  },
  {
    id: 6,
    userIds: [3, 8],
    initiatorUserId: 8,
    type: ConversationType.DIRECTS,
    threads: {
      '03-14-2024': [
        {
          respondent: [
            {
              status: ConversationMessageStatus.READ,
              text: 'Hey! I recently discovered Chatabulous and thought you might be interested.',
              time: '2:00 PM',
              reactions: [],
            },
          ],
        },
        {
          initiator: [
            {
              status: ConversationMessageStatus.READ,
              text: 'Oh, I\'ve heard of it! What makes it stand out?',
              time: '2:05 PM',
              reactions: [],
            },
          ],
        },
        {
          respondent: [
            {
              status: ConversationMessageStatus.READ,
              text: 'The customizable themes and secure messaging features are what caught my attention.',
              time: '2:10 PM',
              reactions: [],
            },
          ],
        },
        {
          initiator: [
            {
              status: ConversationMessageStatus.READ,
              text: 'Interesting! I\'ll definitely give it a try. Thanks for the recommendation.',
              time: '2:15 PM',
              reactions: [],
            },
          ],
        },
      ],
    },
  },
  {
    id: 7,
    userIds: [1, 8],
    initiatorUserId: 1,
    type: ConversationType.DIRECTS,
    threads: {
      '03-15-2024': [
        {
          respondent: [
            {
              status: ConversationMessageStatus.READ,
              text: 'Hey, have you tried Chatabulous yet? I think you\'ll like it!',
              time: '4:30 PM',
              reactions: [],
            },
          ],
        },
        {
          initiator: [
            {
              status: ConversationMessageStatus.READ,
              text: 'I haven\'t, but I\'ve heard good things about it. What do you like most about it?',
              time: '4:35 PM',
              reactions: [],
            },
          ],
        },
        {
          respondent: [
            {
              status: ConversationMessageStatus.READ,
              text: 'The interface is sleek, and it has some unique customization options that make chatting fun.',
              time: '4:40 PM',
              reactions: [],
            },
          ],
        },
        {
          initiator: [
            {
              status: ConversationMessageStatus.READ,
              text: 'Sounds promising! I\'ll download it and give it a try. Thanks!',
              time: '4:45 PM',
              reactions: [],
            },
          ],
        },
      ],
      '03-18-2024': [
        {
          respondent: [
            {
              status: ConversationMessageStatus.READ,
              text: 'Hey! Did you get a chance to try Chatabulous?',
              time: '2:00 PM',
              reactions: [],
            },
          ],
        },
        {
          initiator: [
            {
              status: ConversationMessageStatus.READ,
              text: 'Yes, I did! It\'s amazing. The chat themes and security features are top-notch!',
              time: '2:05 PM',
              reactions: [],
            },
          ],
        },
        {
          respondent: [
            {
              status: ConversationMessageStatus.READ,
              text: 'Glad to hear you liked it! It\'s become my go-to chat app now.',
              time: '2:10 PM',
              reactions: [],
            },
          ],
        },
      ],
    },
  },
  {
    id: 8,
    userIds: [1, 5],
    initiatorUserId: 5,
    type: ConversationType.DIRECTS,
    threads: {
      '03-16-2024': [
        {
          initiator: [
            {
              status: ConversationMessageStatus.READ,
              text: 'Hello! Have you explored the channels section in Chatabulous?',
              time: '3:00 PM',
              reactions: [],
            },
          ],
        },
        {
          respondent: [
            {
              status: ConversationMessageStatus.READ,
              text: 'Hey Aria! Yes, I have. It\'s fantastic!',
              time: '3:05 PM',
              reactions: [],
            },
          ],
        },
        {
          initiator: [
            {
              status: ConversationMessageStatus.READ,
              text: 'I agree! It\'s such a cool feature. I love how it brings people with similar interests together.',
              time: '3:10 PM',
              reactions: [],
            },
          ],
        },
        {
          respondent: [
            {
              status: ConversationMessageStatus.READ,
              text: 'Exactly! And it makes it so much easier to discover new communities and join discussions.',
              time: '3:15 PM',
              reactions: [],
            },
          ],
        },
        {
          initiator: [
            {
              status: ConversationMessageStatus.READ,
              text: 'Plus, the variety of channels available ensures there\'s something for everyone.',
              time: '3:20 PM',
              reactions: [],
            },
          ],
        },
        {
          respondent: [
            {
              status: ConversationMessageStatus.READ,
              text: 'Definitely! It adds a whole new dimension to our chatting experience.',
              time: '3:25 PM',
              reactions: [],
            },
          ],
        },
      ],
    },
  }
];
