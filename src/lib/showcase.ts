import { PROJECTS } from "./data";

const presentation = [
  ["Dekport", "blue", "Founder", "Portfolios, opportunities and a community for Thai students"],
  ["Neuralia", "green", "Distinguished Winner", "How a neural network thinks"],
  ["Syntaxia", "purple", "Apple winner", "Learn programming with SwiftUI"],
  ["VingVis", "orange", "FTC", "Robot paths and team tools"],
  ["Flowtake", "pink", "Side project", "Screen recording and timeline editing"],
  ["ThaiFlickKeyboard", "teal", "Mobile", "Flick typing for Thai"],
  ["Eibraille", "yellow", "CMKL 1st place", "Translate between print and Braille"],
  ["ImaginativeLab", "indigo", "Coming soon", "???"],
];

export const showcase = presentation.map(([title, color, badge, summary]) => {
  const project = PROJECTS.find(p => p.title === title)!;
  const slug = title.toLowerCase();
  return { ...project, slug, color, badge, summary, path: "/works/" + slug };
});

export type Work = typeof showcase[number];
