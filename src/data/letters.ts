export interface Letter {
  id: string;
  title: string;
  category: 'past' | 'present' | 'future';
  date: string;
  previewText: string;
  fullText: string;
}

export const letters: Letter[] = [
  {
    id: 'past',
    title: 'A Letter from Yesterday',
    category: 'past',
    date: 'October 2023',
    previewText: 'Remember when we were strangers, Diti? Our very first conversation...',
    fullText: `My Dearest Diti,

Looking back at where we started, I am filled with a sense of wonder. Before you came into my life, the universe was just a collection of random stars and quiet nights. I still remember the nervous flutter in my chest during our very first conversation, the way your laughter felt like a melody I had been waiting my whole life to hear. 

Every small moment from our past has built the foundation of who we are today. I treasure those early days—the sweet uncertainty, the late-night texts, the gradual realization that you were becoming my entire world. Thank you for walking into my life and choosing to stay.

With all my love,
Aalok`
  },
  {
    id: 'present',
    title: 'A Letter for Today',
    category: 'present',
    date: 'July 1, 2026',
    previewText: 'Right now, as you turn 23, my heart belongs completely to you, Diti...',
    fullText: `My Love, Diti,

Today, as we celebrate your 23rd birthday, I want you to know how deeply you are loved. In the hustle and bustle of daily life, it is easy to let moments slip by, but I want to freeze this one. Right now, in this very second, my heart is full of gratitude for your presence in my life.

I love the way you drink your coffee, the passion in your eyes when you talk about the things you love, and the gentle comfort of your hand in mine. You make the ordinary extraordinary. You are my peace, my anchor, and my greatest joy. Today is all about celebrating the wonderful person you are.

Happy Birthday, Diti Paul. My beautiful soul.

Forever Yours,
Aalok`
  },
  {
    id: 'future',
    title: 'A Letter to Tomorrow',
    category: 'future',
    date: 'Years from Now',
    previewText: 'To the adventures we haven\'t had yet, and the beautiful life we will build together...',
    fullText: `To My Future Wife, Diti,

As I look ahead, the future is bright because you are in it. I dream of the adventures we have yet to embark on, the quiet mornings in a home we build together, and the laughter that will fill our days. 

I promise to stand by you through every season, to celebrate your triumphs, and to hold you close through any storms. I cannot wait to grow old with you, to see the wrinkles of laughter frame your beautiful eyes, and to look back on a lifetime of love. Our story is just beginning, and the best is yet to come.

With infinite love,
Aalok`
  }
];

export const finalLetter = {
  title: 'The Grand Symphony of Us',
  subtitle: 'My Final Promise To You',
  content: `My Sweetheart Diti,

We have traveled through our memories, danced among the stars of our galaxy, walked the halls of our museum, and watched the lanterns float into the moonlit sky. But of all the beautiful things in this universe, nothing compares to the light you bring into my life.

You are my home. My promise to you is simple: I will love you, protect you, and cherish you through every tick of the clock and every corner of this vast universe. 

Thank you for being my partner, my best friend, and my greatest love. 

Happy Birthday, Diti Paul. Here is to us, and to the beautiful universe that led me to you.`
};
