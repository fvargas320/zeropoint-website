// Every App Store review of ZeroPoint, word for word as posted (US store,
// pulled from Apple's review feed on 2026-11-19). Add new ones as they come
// in; never edit a quote or write one.
export type Review = { title: string; body: string; author: string; date: string; stars: number };

export const reviews: Review[] = [
  {
    title: "Phenomenal App !",
    body: "Excellent app with many features that helps me keep track of my record in the shooting range. Best part is that I'm able to add my friends on there, allowing us to compete and see eachother's progress- a fun and creative addition. 10/10 recommend !",
    author: "Kiela S",
    date: "2026-09-21",
    stars: 5,
  },
  { title: "Excellent!", body: "Helped me get rid of my spreadsheet logging", author: "Jbirdd98", date: "2026-08-12", stars: 5 },
  {
    title: "GREAT App!",
    body: "Been getting into guns more recently. Been looking for an app to allow me track, measure, and improve my performance at the range. I looked up on ChatGPT what apps it recommends for a shooting app and it brought me here, and fell in love with the app right away!",
    author: "Chaseanderson5",
    date: "2026-05-05",
    stars: 5,
  },
  { title: "10/10 app", body: "Perfect app for when I go to the range ! Able to keep all my notes private and on my phone.", author: "Alan 6 7 6 7", date: "2026-02-22", stars: 5 },
  {
    title: "Helps Track Progress",
    body: "Solid app for logging my range sessions and seeing where I’m improving without it feeling overcomplicated.",
    author: "Frequent Cava Customer",
    date: "2026-01-26",
    stars: 5,
  },
];
