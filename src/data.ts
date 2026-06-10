import { Confession } from "./types";

export const INITIAL_CONFESSIONS: Confession[] = [
  {
    id: "1",
    vibe: "Crush",
    text: "To the girl in the library with the blue headphones: I've sat across from you every Tuesday for a semester and still can't find the words. You look so focused, I don't want to break the magic.",
    likes: 124,
    relatableCount: 52,
    privateId: "#837a",
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(), // 2 hours ago
    comments: [
      { id: "c1", text: "Go talk to her! The blue headphones girls are always the sweet ones.", createdAt: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(), privateId: "#449z" },
      { id: "c2", text: "Wait, this is so wholesome. Hope she reads this!", createdAt: new Date(Date.now() - 30 * 60 * 1000).toISOString(), privateId: "#192x" }
    ]
  },
  {
    id: "2",
    vibe: "Academic Stress",
    text: "Changing my major in senior year feels like jumping out of a plane without checking the parachute. But I couldn't spend another day pretending to love organic chemistry.",
    likes: 89,
    relatableCount: 42,
    privateId: "#322w",
    createdAt: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(), // 4h ago
    comments: [
      { id: "c3", text: "Organic chemistry is a soul crusher. You made the right choice, respect.", createdAt: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(), privateId: "#881p" }
    ]
  },
  {
    id: "3",
    vibe: "Late Night",
    text: "The silence of the library at 3 AM is the only time I actually feel at peace. No expectations, just me and the hum of the heater.",
    likes: 312,
    relatableCount: 182,
    privateId: "#761b",
    createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(), // 5h ago
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCFHRBRiIBiHowkUwtjEbx5931q0-TabJ6bUQ8ScMvE3I6yoktlNtlkJ5PnPaYfpdxpUdRI6h55e95Gjzmdxod_nV2nRPxdIs7WN3Q42EqggAmlD9c_ZhREzlo-gY8dQ7KL3Hjq5jyHLSQom8kK0Khn-EgXX-XxuNAKkStNNagRQb_caM7IKHZ85nhAvX9nOTY-mdwSTE6P0TX1Qq5JIrq-wKmfY460yKQCCpJgaKJ9SBkR7nNXpxj2VtjLbYqzqja19IY2FDgincuo",
    comments: []
  },
  {
    id: "4",
    vibe: "Dorm Life",
    text: "Whoever keeps stealing my oat milk from the communal fridge: I hope you know I've started putting a tiny bit of salt in it. Enjoy your coffee tomorrow morning.",
    likes: 562,
    relatableCount: 320,
    privateId: "#228o",
    createdAt: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(), // 6h ago
    comments: [
      { id: "c4", text: "This is beautiful petty vengeance. Tell us how they reacted!", createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(), privateId: "#202a" }
    ]
  },
  {
    id: "5",
    vibe: "Friendship",
    text: "Is it weird that I miss my home friends more than I like my college friends? I feel like I'm wearing a mask every single day here.",
    likes: 203,
    relatableCount: 145,
    privateId: "#990x",
    createdAt: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(), // 8h ago
    comments: []
  },
  {
    id: "hottest-1",
    vibe: "Crush",
    text: "To the person who plays the cello in the Music Building every Tuesday at 6 PM: I've started taking the long way to my dorm just to hear you play. You'll probably never know, but you make my week.",
    likes: 1245,
    relatableCount: 680,
    privateId: "#114f",
    createdAt: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(), // 12h ago
    comments: [
      { id: "c5", text: "As a cellist on campus, please come say hi. We love hearing this.", createdAt: new Date(Date.now() - 10 * 60 * 60 * 1000).toISOString(), privateId: "#904y" },
      { id: "c6", text: "This is straight out of a romance novel. I can't.", createdAt: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(), privateId: "#084e" }
    ]
  },
  {
    id: "7",
    vibe: "Late Night",
    text: "The vending machine in North Hall gave me two packs of chips for the price of one. It’s the small wins that keep me going during finals week.",
    likes: 312,
    relatableCount: 92,
    privateId: "#455u",
    createdAt: new Date(Date.now() - 5 * 3600 * 1000).toISOString(),
    comments: []
  },
  {
    id: "8",
    vibe: "Academic Stress",
    text: "I just realized I haven't seen the sun in three days because of this architecture project. Is the sky still blue? Someone verify.",
    likes: 89,
    relatableCount: 45,
    privateId: "#921q",
    createdAt: new Date(Date.now() - 2 * 3600 * 1000).toISOString(),
    comments: []
  }
];
