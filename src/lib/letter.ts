export type LetterPhoto = {
  src: string;
  width: number;
  height: number;
  alt: string;
};

export type Tone = "paper" | "yellow" | "orange" | "red" | "pink" | "purple" | "blue" | "green" | "night";

const photo = (name: string, width: number, height: number, alt: string): LetterPhoto => ({
  src: `/assets/letter/${name}.webp`, width, height, alt,
});

const PHOTO = {
  duck: photo("songkran-duck", 1100, 618, "เราสองคนในงานสงกรานต์ ป๊อปปี้ถือปืนฉีดน้ำรูปเป็ด"),
  mirror: photo("songkran-mirror", 826, 1100, "ถ่ายรูปผ่านกระจกโค้งในวันสงกรานต์"),
  lanternTall: photo("lantern-tall", 826, 1100, "เราสองคนชูสองนิ้วใต้โคมล้านนาหน้าเจดีย์ตอนกลางคืน"),
  lanternWide: photo("lantern-wide", 1100, 825, "เราสองคนกับแถวโคมไฟตอนกลางคืน"),
  path: photo("path", 825, 1100, "เซลฟี่ของเราสองคนบนทางเดินในป่า"),
  fountain: photo("fountain", 1100, 825, "เราสองคนหน้ากำแพงอิฐกับน้ำพุรูปช้าง"),
  game: photo("game", 1100, 825, "เล่นบอร์ดเกมด้วยกันที่คาเฟ่"),
  bookJean: photo("book-jean", 825, 1100, "จีนยกหนังสือการ์ตูนบังหน้าในร้านหนังสือ"),
  bookPoppy: photo("book-poppy", 825, 1100, "ป๊อปปี้ยกหนังสือบังหน้าแล้วชูสองนิ้วในร้านหนังสือ"),
  cones: photo("cones", 825, 1100, "ไอศกรีมโคนสองอันชนกัน"),
  heart: photo("heart", 1022, 334, "ทำมือเป็นรูปหัวใจด้วยกันผ่านวิดีโอคอล"),
};

// Plays through YouTube's own player. The letter runs on this song's clock: the
// data-seconds of the scenes in Letter.tsx add up to `seconds`.
export const SONG = { id: "xsSsRMwWTx0", title: "แค่เธอเข้ามา (Worth The Wait)", artist: "Tilly Birds", seconds: 206 };

type Trip = { photo: LetterPhoto; clip?: string; tone: Tone; day: string; time?: string; note?: string };

// Days and times come from the photos themselves. `note` is optional: a line
// written there appears in handwriting under the date.
export const TRIPS: Trip[] = [
  { photo: PHOTO.duck, tone: "purple", day: "วันสงกรานต์" },
  { photo: PHOTO.lanternWide, tone: "orange", day: "วันลอยกระทง" },
  { photo: PHOTO.path, clip: "/assets/letter/path.mp4", tone: "green", day: "25 ธันวาคม", time: "12:54 น.", note: "เที่ยวเดทด้วยกัน (สวนสัตว์)" },
  { photo: PHOTO.fountain, clip: "/assets/letter/fountain.mp4", tone: "yellow", day: "25 ธันวาคม", time: "13:46 น.", note: "เที่ยวเดทด้วยกัน (สวนสัตว์)" },
  { photo: PHOTO.cones, clip: "/assets/letter/cones.mp4", tone: "red", day: "28 ธันวาคม", time: "14:07 น.", note: "ดูหนังกินไอติม" },
  { photo: PHOTO.bookPoppy, clip: "/assets/letter/book-poppy.mp4", tone: "blue", day: "28 ธันวาคม", time: "14:35 น.", note: "พยายามจะถ่ายรูปอวดแฟนแหละ 555" },
];

// In the order they land on the pile. The last one stays on top.
export const PILE: { photo: LetterPhoto; tone: Tone }[] = [
  { photo: PHOTO.duck, tone: "blue" },
  { photo: PHOTO.lanternTall, tone: "orange" },
  { photo: PHOTO.path, tone: "green" },
  { photo: PHOTO.fountain, tone: "yellow" },
  { photo: PHOTO.game, tone: "purple" },
  { photo: PHOTO.bookJean, tone: "blue" },
  { photo: PHOTO.bookPoppy, tone: "pink" },
  { photo: PHOTO.mirror, tone: "orange" },
  { photo: PHOTO.cones, tone: "red" },
  { photo: PHOTO.heart, tone: "purple" },
];

export const PAIRS = [PHOTO.lanternTall, PHOTO.path, PHOTO.game, PHOTO.bookJean, PHOTO.bookPoppy, PHOTO.cones];

export const GAME = PHOTO.game;

export const HANDS = {
  jean: photo("hand-jean", 454, 328, "จีนยกมือทำหัวใจครึ่งซ้าย"),
  poppy: photo("hand-poppy", 393, 328, "ป๊อปปี้ยกมือทำหัวใจครึ่งขวา"),
};

export const SAND = photo("sand", 1050, 1400, "ข้อความ Jean ♡ Poppy เขียนไว้บนหาดทราย");
