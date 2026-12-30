export const STORY_IMAGES = {
  midnightSky: '/src/assets/images/midnight_sky_backdrop_1798626333802.jpg',
  aprilRose: '/src/assets/images/april_rose_silk_1798626333420.jpg',
  champagneLights: '/src/assets/images/champagne_night_lights_1798626333353.jpg',
} as const;

export interface ReflectionParagraph {
  id: string;
  chapter: string;
  text: string;
  emphasis?: string;
}

export const REFLECTION_PARAGRAPHS: ReflectionParagraph[] = [
  {
    id: 'back-in-life',
    chapter: 'I',
    text: 'I don’t think I fully realized how much I missed talking to you until you were actually back in my days again. It just felt natural—quietly warm, easy, and genuinely good.',
  },
  {
    id: 'conversations',
    chapter: 'II',
    text: 'It was never about big grand moments. It was the late conversations, the random check-ins, the little details you remembered, and the way a laugh with you could fix a whole afternoon.',
  },
  {
    id: 'ordinary-days',
    chapter: 'III',
    text: 'Even the most ordinary days somehow felt lighter after April 20. Suddenly there was someone I always wanted to tell the small things to.',
  },
  {
    id: 'paths-crossed',
    chapter: 'IV',
    text: 'Out of all the timing in the world, I’m just really grateful our paths crossed back together when they did. I still think about how lucky I got that we started talking again.',
  },
  {
    id: 'more-memories',
    chapter: 'V',
    text: 'And if this part of the year already meant this much to me, I can’t wait to see all the quiet mornings, loud laughs, and new memories waiting ahead of us.',
  },
];

export interface TimelineChapter {
  id: string;
  index: string;
  dateLabel: string;
  title: string;
  body: string;
  paragraphs?: string[];
  visualMotif?: 'study-note';
  note: string;
}

export const TIMELINE_CHAPTERS: TimelineChapter[] = [
  {
    id: 'april-20',
    index: '01',
    dateLabel: 'April 20',
    title: 'The day my year really began.',
    body: 'After a long time without contact, we started talking again. No dramatic buildup—just a simple moment that quietly changed the whole tone of my 2026.',
    note: 'Beginning of my real year',
  },
  {
    id: 'conversations',
    index: '02',
    dateLabel: 'The days after',
    title: 'Standing by me through my Baccalaureate year.',
    body: 'Among all the little things I remember, there’s something I could never forget: the way you stood by my side during my Baccalaureate year.',
    paragraphs: [
      'Among all the little things I remember, there’s something I could never forget: the way you stood by my side during my Baccalaureate year.',
      'You actually came and waited for me while I was inside taking my exam. You might think that was just a simple thing to do, but to me, it meant the world.',
      'You supported me during a time that wasn’t always easy, and I don’t think you realize how much I appreciated having you there.',
      'It’s about knowing that while I was inside, you were right there waiting for me. And that’s something I’ll always carry in my heart.',
      'Thank you for being part of that chapter of my life.',
    ],
    visualMotif: 'study-note',
    note: 'My Baccalaureate year',
  },
  {
    id: 'little-moments',
    index: '03',
    dateLabel: 'Throughout 2026',
    title: 'The laughs, little surprises and unforgettable moments.',
    body: 'The jokes only we got, the quiet comfort on harder days, and all the little moments in between that slowly became my favorite memories of the year.',
    note: 'Ordinary days made brighter',
  },
  {
    id: 'december-31',
    index: '04',
    dateLabel: 'December 31',
    title: 'Here we are, ready for another chapter.',
    body: 'Closing out 2026 grateful for every second since April 20—and genuinely excited to walk into a brand new year with you beside me.',
    note: 'On the edge of 2027',
  },
];

export const FINAL_LETTER_PARAGRAPHS: string[] = [
  'Before this year ends, there’s just one thing I want to wish for us.',
  'May Allah keep us together in this dunya and in the akhirah. May He protect you, guide your steps, fill your heart with peace, and bless every little thing you dream of.',
  'May He keep happiness close to you, give you strength through every difficult day, and make the coming year kinder and more beautiful for you.',
  'I hope we keep growing, laughing, supporting each other, making memories, and finding new reasons to be grateful.',
  'Thank you for being one of the most beautiful parts of my 2026.',
  'And if I could choose one thing to carry with me into 2027, it would be the chance to keep making beautiful memories with you.',
];
