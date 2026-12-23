import Image from "next/image";

const photos = [
  ["apple-park-laptop", 800, 1422, "Jean working on a laptop under a tree by the rainbow at Apple Park", "จีนนั่งใช้แล็ปท็อปใต้ต้นไม้ใกล้ซุ้มสายรุ้งที่ Apple Park"],
  ["moodeng-award", 615, 410, "Receiving the Moodeng AI Challenge Track 3 award", "รับรางวัล Track 3 ในงาน Moodeng AI Challenge"],
  ["ftc-inspire", 900, 599, "Team PRC-GC-Minerva with the FTC Inspire Award, 3rd place", "ทีม PRC-GC-Minerva กับรางวัล Inspire Award อันดับ 3"],
  ["posn-camp", 900, 600, "Jean at POSN Computer Olympiad camp 1", "จีนในค่าย สอวน. คอมพิวเตอร์ ค่าย 1"],
  ["today-at-apple", 807, 605, "Jean at a Swift Student Challenge session at Apple", "จีนในกิจกรรม Swift Student Challenge ที่ Apple"],
] as const;

const copy = {
  en: {
    why: "The question behind it",
    story: [
      "I would like to know what a whale would say if we could understand it. I could not start with whales, so I started with my hamster: AI Augment was a one-shot learning experiment that tried to read behaviour from a single day of data. Later I took the idea to Moo Deng, the pygmy hippo, and learned how hard it is to make something work across species.",
      "Animals, language models and human memory look unrelated, but I keep asking the same thing: how do we understand what is happening inside a mind that we cannot experience ourselves?",
    ],
    builds: "Research and builds",
    items: [
      ["INDEX", "An AI rehabilitation prototype for memory care: screening support, activity analysis, memory recall and VR Snoezelen therapy. A research project, not a medical device."],
      ["Moo Deng behaviour models", "Multi-task LSTM and vision models for pose, mood, hunger and movement prediction, without manual labels."],
      ["Kanitakorn", "An 8B Thai-focused language model, explored through continued pretraining and fine-tuning on a $100 compute budget."],
      ["Eibraille", "As a team member I built the backend, AI features and a Thai-to-Braille translator. The team's project went on to further awards, including an ISEF Grand Award."],
      ["Security", "Two to three years of bug bounty practice on HackerOne and Proofhacken before joining national CTFs: Thailand Cyber Top Talent in 2024 and the on-site final in 2025."],
      ["English", "A four-week course at Brighton Language College in the UK, assessed at B1+."],
      ["Leading and sharing", "Student Council in 2023, class committee in 2026, and a robotics workshop for younger students with GCMinerva."],
    ],
  },
  th: {
    why: "คำถามที่อยู่เบื้องหลัง",
    story: [
      "ผมอยากรู้ว่าถ้าเราเข้าใจภาษาวาฬได้ วาฬจะเล่าอะไรให้ฟัง แต่เริ่มจากวาฬไม่ได้ ผมเลยเริ่มจากแฮมสเตอร์ที่เลี้ยงไว้ AI Augment เป็นการทดลองแบบ one-shot learning ที่พยายามอ่านพฤติกรรมจากข้อมูลเพียงหนึ่งวัน ต่อมาผมนำแนวคิดนี้ไปใช้กับหมูเด้ง และได้รู้ว่าการทำให้ใช้ได้ข้ามสายพันธุ์นั้นยากแค่ไหน",
      "สัตว์ โมเดลภาษา และความทรงจำของคน ดูเหมือนไม่เกี่ยวกัน แต่ผมถามคำถามเดิมอยู่เสมอ เราจะเข้าใจสิ่งที่เกิดขึ้นในจิตใจที่เราไม่มีวันสัมผัสเองได้อย่างไร",
    ],
    builds: "งานวิจัยและสิ่งที่สร้าง",
    items: [
      ["INDEX", "ต้นแบบระบบ AI ฟื้นฟูด้านความจำ ช่วยคัดกรอง วิเคราะห์กิจกรรม ทบทวนความทรงจำ และบำบัดแบบ Snoezelen ผ่าน VR เป็นงานวิจัย ไม่ใช่เครื่องมือแพทย์"],
      ["โมเดลพฤติกรรมหมูเด้ง", "โมเดล LSTM แบบหลายงานและโมเดลภาพ สำหรับท่าทาง อารมณ์ ความหิว และการเคลื่อนไหว โดยไม่ต้องติดป้ายข้อมูลเอง"],
      ["คณิตกร (Kanitakorn)", "โมเดลภาษา 8B ที่เน้นภาษาไทย ทดลองเทรนต่อและปรับแต่งด้วยงบประมวลผล 100 ดอลลาร์"],
      ["Eibraille", "ในฐานะสมาชิกทีม ผมพัฒนาระบบหลังบ้าน ความสามารถด้าน AI และตัวแปลภาษาไทยเป็นอักษรเบรลล์ ต่อมาโครงงานของทีมได้รับรางวัลเพิ่มเติม รวมถึง Grand Award จาก ISEF"],
      ["ความปลอดภัย", "ฝึกหาช่องโหว่บน HackerOne และ Proofhacken สองถึงสามปีก่อนแข่ง CTF ระดับประเทศ ได้แก่ Thailand Cyber Top Talent ปี 2024 และรอบชิงชนะเลิศปี 2025"],
      ["ภาษาอังกฤษ", "เรียนสี่สัปดาห์ที่ Brighton Language College สหราชอาณาจักร ผลประเมินระดับ B1+"],
      ["ผู้นำและการแบ่งปัน", "สภานักเรียนปี 2023 คณะกรรมการระดับชั้นปี 2026 และจัดเวิร์กช็อปหุ่นยนต์ให้รุ่นน้องกับทีม GCMinerva"],
    ],
  },
};

export default function AboutMore({ thai = false }: { thai?: boolean }) {
  const text = copy[thai ? "th" : "en"];
  return <>
    <section className="card card-prose">
      <h2 className="ft">{text.why}</h2>
      {text.story.map(p => <p key={p}>{p}</p>)}
    </section>
    <section className="card card-prose">
      <h2 className="ft">{text.builds}</h2>
      {text.items.map(([title, desc]) => <p key={title}><strong>{title}</strong> — {desc}</p>)}
    </section>
    <div className="about-photos">
      {photos.map(([name, width, height, en, th]) =>
        <Image key={name} src={`/assets/about/${name}.webp`} width={width} height={height} alt={thai ? th : en} />)}
    </div>
  </>;
}
