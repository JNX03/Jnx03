export type Photo = { name: string; width: number; height: number; en: string; th: string };
export type Activity = {
  id: string;
  date: string;
  en: { title: string; text: string };
  th: { title: string; text: string };
  photos: Photo[];
  href?: string;
};

const photo = (name: string, width: number, height: number, en: string, th: string) => ({ name, width, height, en, th });

export const ACTIVITIES: Activity[] = [
  {
    id: "shipaton", date: "2026", href: "https://shipaton.dekport.com/",
    en: { title: "Hosting Shipaton Chiang Mai", text: "A one-day community build-and-pitch event run with DekPort on 27 September 2026 at Manabi Co-Working Space. Students turned ideas into prototypes and presented them on stage." },
    th: { title: "จัดงาน Shipaton เชียงใหม่", text: "กิจกรรมสร้างและนำเสนอผลงานหนึ่งวันร่วมกับ DekPort เมื่อ 27 กันยายน 2569 ที่ Manabi Co-Working Space นักเรียนเปลี่ยนไอเดียเป็นต้นแบบแล้วขึ้นนำเสนอบนเวที" },
    photos: [photo("shipaton-group", 480, 360, "Participants at Shipaton Chiang Mai", "ผู้เข้าร่วมงาน Shipaton เชียงใหม่"), photo("shipaton-award", 384, 288, "Handing over the first place prize", "มอบรางวัลชนะเลิศ")],
  },
  {
    id: "today-at-apple", date: "2026",
    en: { title: "Speaking at Today at Apple, Apple Iconsiam", text: "Invited to share how Neuralia was built, along with the Swift Student Challenge and three days at Apple Park." },
    th: { title: "วิทยากรงาน Today at Apple ที่ Apple Iconsiam", text: "ได้รับเชิญไปเล่าเส้นทางการพัฒนา Neuralia ประสบการณ์ Swift Student Challenge และสามวันที่ Apple Park" },
    photos: [photo("today-at-apple-talk", 391, 293, "Presenting Neuralia on stage at Apple Iconsiam", "นำเสนอ Neuralia บนเวทีที่ Apple Iconsiam"), photo("coding-club-talk", 361, 271, "Talking about Swift Coding Clubs", "เล่าเรื่อง Swift Coding Club")],
  },
  {
    id: "swift-community", date: "2025 – 2026",
    en: { title: "Swift Coding Club Thailand", text: "After winning the Swift Student Challenge I joined to share the experience, teach Swift fundamentals and support student-led iOS activities, including presenting Syntaxia at Apple Central World." },
    th: { title: "Swift Coding Club Thailand", text: "หลังได้รางวัล Swift Student Challenge ผมเข้าร่วมเพื่อแบ่งปันประสบการณ์ สอนพื้นฐาน Swift และสนับสนุนกิจกรรม iOS ของนักเรียน รวมถึงนำเสนอ Syntaxia ที่ Apple Central World" },
    photos: [photo("central-world", 390, 293, "Group photo at Apple Central World", "ถ่ายรูปหมู่ที่ Apple Central World"), photo("wwdc-panel", 324, 167, "Panel on Thai students' journeys to WWDC", "เสวนาเส้นทางของนักเรียนไทยสู่ WWDC")],
  },
  {
    id: "swift-camp", date: "2026",
    en: { title: "Teaching assistant, Swift Camp Chiang Mai", text: "Helped beginners build their first SwiftUI apps, debugged errors one on one and turned their ideas into working iOS projects." },
    th: { title: "ผู้ช่วยสอน Swift Camp เชียงใหม่", text: "ช่วยผู้เริ่มต้นสร้างแอป SwiftUI แรก แก้ข้อผิดพลาดแบบตัวต่อตัว และเปลี่ยนไอเดียให้เป็นโปรเจกต์ iOS ที่ใช้งานได้" },
    photos: [photo("swift-camp", 384, 256, "Helping students at Swift Camp", "ช่วยนักเรียนในค่าย Swift Camp")],
  },
  {
    id: "robotics-workshop", date: "2025",
    en: { title: "Robotics workshop with GCMinerva and LUCA", text: "Led an introductory workshop for younger students on 22 November 2025: basic Java, block coding, the FTC SDK, robot control and VR/AR ideas with a real robot. Explaining it simply also showed me ways to improve our own robot's logic." },
    th: { title: "เวิร์กช็อปหุ่นยนต์ GCMinerva × LUCA", text: "นำเวิร์กช็อปพื้นฐานให้รุ่นน้องเมื่อ 22 พฤศจิกายน 2568 สอน Java เบื้องต้น การเขียนโปรแกรมแบบบล็อก FTC SDK การควบคุมหุ่นยนต์ และแนวคิด VR/AR กับหุ่นยนต์จริง การอธิบายให้ง่ายช่วยให้ผมเห็นวิธีปรับปรุงหุ่นยนต์ของเราด้วย" },
    photos: [photo("workshop", 444, 333, "Workshop group at LUCA Learning Space", "ผู้ร่วมเวิร์กช็อปที่ LUCA Learning Space")],
  },
  {
    id: "leadership", date: "2023 – 2026",
    en: { title: "Student leadership", text: "Student Council and class committee in 2023, continued event, activity and publication work through 2024–2025, then the Quinn'26 class committee for IT, events and media." },
    th: { title: "ผู้นำนักเรียน", text: "สภานักเรียนและคณะกรรมการระดับชั้นในปี 2566 ช่วยงานกิจกรรมและสื่อต่อเนื่องในปี 2567–2568 และเป็นคณะกรรมการรุ่น Quinn'26 ดูแลด้านไอที กิจกรรม และสื่อ" },
    photos: [photo("student-council", 384, 288, "Student Council group photo", "ภาพหมู่สภานักเรียน")],
  },
];
