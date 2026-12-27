import { shows, watch } from "../../data/episodes";
export const productions = [
  {
    name: "Raw Jam",
    id: shows[0].image,
    type: "Music session",
    credit: "Ram Miriyala",
    duration: "01:59:31",
    frames: [1, 2, 3],
    focus: "44%",
    copy: "In an open-air session, Ram Miriyala moves between singing and storytelling. He traces the folk traditions that shaped his sound and talks about making a living as an independent artist.",
  },
  {
    name: "Raw Experience",
    id: shows[1].image,
    type: "On location",
    credit: "Tharun Bhascker",
    duration: "02:14:32",
    frames: [2, 3],
    focus: "42%",
    copy: "Tharun Bhascker takes Vamshi through the making of a Telugu film. The conversation follows a director’s decisions from pre-production and managing a set to the final edit and sound mix.",
    partner: "Wispr Flow",
    placement:
      "Viewers could try the dictation app using a 90-day offer and a redemption guide in the episode description.",
  },
  {
    name: "Raw Talks",
    id: "J78--rp4ehc",
    type: "Studio interview",
    credit: "Karthik Reddy",
    duration: "01:52:58",
    frames: [2, 3],
    focus: "70%",
    copy: "For episode 150, Blume Ventures co-founder Karthik Reddy joins Vamshi to talk about early internet bets, the dot-com crash and what he looks for in a founder.",
    partner: "Bower School of Entrepreneurship",
    placement:
      "The episode pairs a conversation about backing founders with a direct link to Bower’s course finder.",
  },
  {
    name: "Telugu Open Mic",
    id: shows[2].image,
    type: "Campus event",
    credit: "JNTU Hyderabad",
    duration: "00:07:49",
    frames: [3, 1],
    focus: "72%",
    copy: "The fifth Telugu Open Mic hands the microphone to the audience at JNTU. This short cut follows students from the campus corridors to the stage with Vamshi.",
  },
];
export type Production = (typeof productions)[number];
export const frame = (show: Production, i = 0) =>
  "/productions/" + show.id + "-maxres" + show.frames[i] + ".jpg";
export const episode = (show: Production) => watch(show.id);
