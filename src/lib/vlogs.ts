type Copy = { title: string; text: string[] };
type Shot = { name: string; en: string; th: string };

export type Vlog = {
  slug: string;
  youtube: string;
  /** ISO 8601 length, for the VideoObject markup. */
  duration: string;
  meta: { en: string; th: string };
  intro: { en: string[]; th: string[] };
  /** `at` is where the section starts in the video, in seconds. */
  sections: { at: number; en: Copy; th: Copy; shots?: Shot[] }[];
};

/** Written versions of the "A Life Event" videos. Titles, dates and covers live in POSTS. */
export const VLOGS: Vlog[] = [
  {
    slug: "posn-camp",
    youtube: "Jq8apebwUAM",
    duration: "PT40M",
    meta: {
      en: "3–17 October 2026 · Yupparaj Wittayalai School, Chiang Mai",
      th: "3–17 ตุลาคม 2569 · โรงเรียนยุพราชวิทยาลัย เชียงใหม่",
    },
    intro: {
      en: [
        "I sat the POSN entrance exam every year of secondary school. Three years of mathematics, then three of computing. I finally got into camp in my last year.",
        "There is no camp 2 in this story, because I did not make it that far. I would still go back every time.",
      ],
      th: [
        "ผมสอบ สอวน. ทุกปีตั้งแต่ ม.1 ครับ สามปีแรกสอบคณิตศาสตร์ พอขึ้น ม.4 ก็ย้ายมาสอบคอม จน ม.6 ถึงได้เข้าค่ายสักที",
        "ถามว่ามีค่าย 2 ไหม ไม่มีครับ ไม่ติด แต่ถ้าย้อนกลับไปได้ ผมก็เลือกไปทุกครั้งอยู่ดี",
      ],
    },
    sections: [
      {
        at: 20,
        en: {
          title: "Six exams",
          text: [
            "I had been writing code since the first year of secondary school, so switching to the computing exam sounded easy. The paper turned out to have more mathematics in it than computing.",
            "Missing it in year five hurt. When the announcement said final-year students could still apply, I signed up straight away and studied for two full months. I scored 51 out of 75, got in, and confirmed my place the same day.",
          ],
        },
        th: {
          title: "สอบหกปี",
          text: [
            "ผมเขียนโค้ดมาตั้งแต่ ม.1 เลยคิดว่าย้ายมาสอบคอมคงไม่ยาก แต่พอเจอข้อสอบจริง เหมือนจะเจอคณิตเยอะกว่าคอมอีกครับ",
            "ตอน ม.5 สอบไม่ติด ผมดิ่งไปพักหนึ่ง พอมีประกาศว่า ม.6 ยังสอบได้ ผมสมัครทันทีแล้วอ่านหนังสือสองเดือนเต็ม รอบนี้ได้ 51 จาก 75 คะแนน ติดแล้วก็ยืนยันสิทธิ์วันนั้นเลย",
          ],
        },
      },
      {
        at: 456,
        en: {
          title: "Thirty-five people who write code",
          text: [
            "The first thing we did at camp was not programming. It was icebreakers, which is a lot to ask of a room full of programmers. I would not have picked it, but it worked, and without it we would have sat there stressed and silent.",
            "One game had us write down everyone we could name. Most people got 15 or 16. I had 23 or 24 and kept quiet about it, because I was sure they would test me and make me dance.",
          ],
        },
        th: {
          title: "คนเขียนโค้ด 35 คนในที่เดียวกัน",
          text: [
            "สิ่งแรกที่ได้ทำในค่ายไม่ใช่เขียนโค้ดครับ แต่เป็นละลายพฤติกรรม ส่วนตัวผมไม่ค่อยชอบ แต่มันทำให้รู้จักกันเร็วจริง ถ้าไม่มีก็คงนั่งเครียดเขียนโปรแกรมกันไปแล้ว",
            "มีเกมให้เขียนชื่อคนที่รู้จัก คนอื่นได้ประมาณ 15–16 คน ผมได้ 23–24 คน แต่ไม่ได้บอกใคร เพราะรู้ว่าถ้าบอกต้องโดนเทสต์ แล้วถ้าตอบผิดโดนออกไปเต้นแน่",
          ],
        },
      },
      {
        at: 1087,
        en: {
          title: "Mathematics, then C++ until midnight",
          text: [
            "The first few days were mostly mathematics: counting, permutations, series, matrices. After that it was all code. Arrays and vectors came first, then the parts I really had to take notes on, linked lists and pointers.",
            "I usually write Swift and JavaScript, and I had not touched Codeforces in two or three years, so C++ had to come back from somewhere. We were up at six, in class from about half past eight, and back at the hotel doing problems until midnight. On day five I recorded myself saying I was nearly dead.",
            "You could use AI to understand a problem, but not to hand one in. The exam machines have no internet, so you have to be able to write it yourself.",
          ],
        },
        th: {
          title: "เรียนคณิต แล้วเขียน C++ ถึงเที่ยงคืน",
          text: [
            "สองสามวันแรกเรียนคณิตเป็นหลัก ทั้งกฎการนับ การเรียงสับเปลี่ยน อนุกรม และเมทริกซ์ หลังจากนั้นคือคอมล้วน ๆ เริ่มจาก Array กับ Vector แล้วไปถึง Linked List กับ Pointer ที่ผมต้องนั่งจดจริงจัง",
            "ปกติผมเขียน Swift กับ JavaScript ส่วน Codeforces ก็ไม่ได้ทำมา 2–3 ปีแล้ว เลยต้องรื้อฟื้น C++ ใหม่ ตื่นหกโมง เรียนตั้งแต่แปดโมงครึ่ง กลับโรงแรมก็ทำโจทย์ต่อถึงเที่ยงคืน วันที่ห้าผมอัดคลิปบอกว่าใกล้ตายแล้วครับ",
            "ถาม AI ให้ช่วยอธิบายได้ แต่ให้มันเจนโค้ดแล้วเอาไปส่งไม่ได้ เพราะห้องสอบไม่มีอินเทอร์เน็ต ต้องเขียนเองเป็น",
          ],
        },
        shots: [
          { name: "icebreaker", en: "Icebreakers before anyone touched a keyboard.", th: "ละลายพฤติกรรมก่อนได้แตะคีย์บอร์ด" },
          { name: "class", en: "Class in the computer lab.", th: "บรรยากาศเรียนในห้องคอม" },
        ],
      },
      {
        at: 1597,
        en: {
          title: "The midterm, a power cut and a dead grader",
          text: [
            "Day seven was the midterm: three hours, four problems, 400 points. The power went out and the grader went down. I was told none of that had happened in previous years, so I suppose we were special.",
            "My score was neither terrible nor great, and most of the camp 2 places are decided there. What I remember more is that nobody laughed at anyone's code. People just came over and helped find the solution.",
          ],
        },
        th: {
          title: "สอบกลางค่าย ไฟดับ Grader ล่ม",
          text: [
            "วันที่เจ็ดคือสอบกลางค่าย 3 ชั่วโมง 4 ข้อ 400 คะแนน แล้วก็มีทั้งไฟดับ ทั้ง Grader ล่ม ปีก่อน ๆ ไม่เคยเกิด มาเกิดปีผมหมดเลย ก็เจ๋งดีครับ",
            "คะแนนผมไม่ได้แย่มาก ไม่ได้ดีมาก ซึ่งส่วนใหญ่ก็ตัดสินกันตรงนี้แหละว่าใครจะได้ไปค่าย 2 แต่ที่ผมประทับใจคือไม่มีใครว่ากันเรื่องโค้ดเลย ทุกคนเข้ามาช่วยกันหาวิธีแก้",
          ],
        },
      },
      {
        at: 1684,
        en: {
          title: "How to get caught by your own buddy",
          text: [
            "Everyone was secretly assigned a buddy to leave gifts for. I used to write CTF challenges, so mine got snacks and a puzzle to decode from binary. Then I left it at the door and ran.",
            "My cover did not last. I had put Japanese in the letter, and I had also typed Japanese in the camp group chat. My buddy then checked which account had uploaded the files to Drive. I had forgotten it was a computing camp.",
          ],
        },
        th: {
          title: "โดนบัดดี้จับได้",
          text: [
            "ในค่ายมีระบบบัดดี้ ต้องแอบเอาของไปให้โดยไม่ให้เขารู้ว่าเราเป็นใคร ผมเคยแต่งโจทย์ CTF มาก่อน เลยให้ทั้งขนมและโจทย์ถอด Binary เอาไปวางหน้าห้องเสร็จก็วิ่งหนีครับ",
            "แต่ผมพลาด ในจดหมายผมใช้ภาษาญี่ปุ่น แล้วดันเคยพิมพ์ภาษาญี่ปุ่นในกลุ่มไลน์ค่ายไปแล้ว แถมบัดดี้ยังเข้าไปเช็กอีเมลคนที่อัปโหลดไฟล์ลง Drive อีก ผมลืมไปว่านี่มัน สอวน. คอม",
          ],
        },
      },
      {
        at: 1935,
        en: {
          title: "Last night, last exam",
          text: [
            "The last days went quickly: a party, the buddy reveal, and a few people singing who slowly became a whole stage of people singing. I did not join in. Nobody needs that.",
            "I did much better at the end of camp, with 220 points and sixth place. I walked up for my certificate too tired to smile properly, then went back to film the empty classroom.",
            "We still talk on Discord about how to write things. If I go back, it will not be to sit the exam. Maybe as a TA.",
          ],
        },
        th: {
          title: "คืนสุดท้ายกับสอบท้ายค่าย",
          text: [
            "ช่วงท้ายผ่านไปเร็วมาก มีงานเลี้ยง เฉลยบัดดี้ แล้วก็ร้องเพลงกัน ตอนแรกมีอยู่สามคน สุดท้ายขึ้นไปเต็มเวที ส่วนผมไม่เอาดีกว่าครับ อย่าให้ผมร้องเลย",
            "ปลายค่ายผมทำคะแนนได้เยอะขึ้นมาก ได้ 220 คะแนน อยู่ที่ 6 ตอนขึ้นไปรับเกียรติบัตรผมยิ้มแล้วนะครับ แต่เหนื่อยจนเหมือนไม่ได้ยิ้ม จากนั้นก็กลับไปถ่ายห้องเรียนเป็นครั้งสุดท้าย",
            "ตอนนี้ทุกคนยังคุยเรื่องโค้ดกันอยู่ใน Discord ถ้ามีโอกาสผมอาจกลับไปอีก แต่คงไม่ใช่ในฐานะคนสอบ อาจจะเป็น TA ครับ",
          ],
        },
        shots: [
          { name: "prizes", en: "Grader points could be traded for these.", th: "แต้ม Grader เอามาแลกของพวกนี้ได้" },
          { name: "certificate", en: "The certificate ceremony, 17 October.", th: "พิธีมอบเกียรติบัตร 17 ตุลาคม" },
        ],
      },
    ],
  },
  {
    slug: "yuvai-india",
    youtube: "dPshgGiKCTo",
    duration: "PT50M",
    meta: {
      en: "February 2026 · India AI Impact Summit, New Delhi",
      th: "กุมภาพันธ์ 2569 · India AI Impact Summit กรุงนิวเดลี",
    },
    intro: {
      en: [
        "Twenty teams reached the final of YUVAi, a global AI competition for young people. Mine had one person in it.",
        "I was 16, travelling to India without a guardian, with a project called INDEX and a slide deck I had not finished. I lost. This is the rest of it.",
      ],
      th: [
        "YUVAi เป็นงานแข่ง AI ของเยาวชนจากทั่วโลก รอบสุดท้ายมี 20 ทีมครับ ส่วนทีมผมมีกันอยู่ 1 คน",
        "ตอนนั้นผมอายุ 16 ไปอินเดียโดยไม่มีผู้ปกครอง พร้อมโปรเจกต์ชื่อ INDEX กับสไลด์ที่ยังทำไม่เสร็จ สรุปสั้น ๆ คือผมแพ้ครับ ส่วนที่เหลืออยู่ข้างล่างนี้",
      ],
    },
    sections: [
      {
        at: 40,
        en: {
          title: "It started with an email",
          text: [
            "I had entered the Intel AI Global Impact Festival alone and finished in Thailand's top three. Afterwards an email arrived saying my work had stood out and inviting me to apply for YUVAi.",
            "It was not a shortcut. I applied like everyone else and went through four stages before the email that said top 20. The organisers paid for the flights, and even rebooked mine so I could travel with the other teams from my school.",
            "If you are thinking of competing alone, my advice is to find a team. It is tiring.",
          ],
        },
        th: {
          title: "เริ่มจากอีเมลฉบับหนึ่ง",
          text: [
            "ผมลงแข่ง Intel AI Global Impact Festival คนเดียว แล้วติดท็อป 3 ของประเทศ หลังจากนั้นก็มีอีเมลมาบอกว่างานของเราน่าสนใจ ชวนให้สมัคร YUVAi",
            "ไม่ได้มีทางลัดนะครับ ผมสมัครตามปกติ ผ่านมาสี่สเตจกว่าจะได้อีเมลว่าติด 20 ทีมสุดท้าย เขาออกค่าตั๋วให้หมด แล้วยังซื้อตั๋วใหม่ให้ผมได้บินไฟลต์เดียวกับทีมอื่นจากโรงเรียนด้วย",
            "ถ้าใครคิดจะแข่งคนเดียว ผมแนะนำว่าไปหาทีมครับ เหนื่อยใช้ได้เลย",
          ],
        },
      },
      {
        at: 385,
        en: {
          title: "Three slides and a broken build",
          text: [
            "The rules allowed three slides at most. I normally use about ten to cover the problem, the solution, the business and what comes next. So on the flight to Delhi I had a row of four seats to myself and did not sleep. I had VS Code open because the system had broken.",
            "We landed around midnight. By one in the morning I was alone in a hotel room with a connecting door that did not lock and portraits on the wall facing the bed. I practised my pitch instead of sleeping.",
          ],
        },
        th: {
          title: "สไลด์สามหน้ากับระบบที่พังบนเครื่องบิน",
          text: [
            "เขาให้ใช้สไลด์ไม่เกินสามหน้า ปกติผมใช้ประมาณสิบหน้า ทั้งปัญหา วิธีแก้ ธุรกิจ และแผนต่อไป บนเครื่องไปเดลี แถวสี่ที่นั่งของผมไม่มีใครเลย แต่ผมก็ไม่ได้นอน เพราะต้องเปิด VS Code แก้โค้ด ระบบมันแตก",
            "ถึงนิวเดลีตอนเที่ยงคืน ตีหนึ่งผมอยู่ในห้องพักคนเดียว มีประตูเชื่อมไปอีกห้องที่ไม่ได้ล็อก แล้วก็มีรูปคนบนผนังหันมาทางเตียงพอดี นอนไม่หลับครับ เลยลุกมาซ้อมนำเสนอแทน",
          ],
        },
      },
      {
        at: 709,
        en: {
          title: "Five minutes on stage",
          text: [
            "On 17 February I set up my booth, on the wrong day as it turned out, and rehearsed on whoever stopped by. By the time I got on stage I was too tired to follow my own script. I paced around, and I said a different number from the one on the screen.",
            "I knew I had lost before I was off the stage. The other Thai teams I came with all won. I was the only one from our group in the top 20 who did not. They had two or three people each and I had just me, but that is an excuse. A loss is a loss, and I was happy for them.",
          ],
        },
        th: {
          title: "ห้านาทีบนเวที",
          text: [
            "วันที่ 17 กุมภาพันธ์ผมไปตั้งบูธ ซึ่งจริง ๆ ตั้งผิดวัน แต่ก็ได้ซ้อมพูดกับคนที่แวะมา พอขึ้นเวทีจริงผมง่วงจนพูดไม่ตรงสคริปต์เลย เดินไปเดินมา ในจอเขียนเลขหนึ่ง ผมพูดอีกเลขหนึ่ง",
            "ผมรู้ว่าแพ้ตั้งแต่ลงจากเวทีแล้ว ทีมไทยทีมอื่นที่มาด้วยกันชนะหมด ผมแพ้อยู่คนเดียว เขามากันทีมละสองสามคน ส่วนผมมาคนเดียว แต่นั่นก็ข้ออ้างครับ แพ้ก็คือแพ้ แล้วผมก็ยินดีกับเขาด้วย",
          ],
        },
        shots: [
          { name: "hotel-room", en: "Checking in, 1 am. I pitched that afternoon.", th: "ถึงห้องตอนตีหนึ่ง บ่ายวันนั้นต้องขึ้นพูด" },
          { name: "stage", en: "The stage before the awards ceremony.", th: "เวทีก่อนเริ่มพิธีประกาศรางวัล" },
        ],
      },
      {
        at: 894,
        en: {
          title: "Walking the halls",
          text: [
            "With nothing left to win, I spent the next day filming the summit until my phone died. I took Hall 5 because it had Google and NVIDIA.",
            "I spoke Thai to Gemini's live translation and it answered in Thai that was understandable, just not how anyone here talks. NVIDIA had given its space to the teams it supports, with a drone that flies itself and a robot dog trained in the Isaac simulator. In Hall 4 there was an Indian air taxi and Mappls, India's own map, where I stayed far too long.",
            "When I came back to Google, the booth was packed. It was their CEO. I had managed a selfie with Tim Cook, so I wanted to try again, but this one was roped off.",
          ],
        },
        th: {
          title: "เดินดูงาน",
          text: [
            "แข่งจบแล้ว วันถัดมาผมเลยเดินถ่ายงานจนแบตโทรศัพท์หมด ผมเลือกฮอลล์ 5 เพราะมี Google กับ NVIDIA",
            "ผมลองพูดไทยกับ Gemini Live มันแปลกลับมาพอเข้าใจได้ แต่คนไทยไม่ค่อยพูดกันแบบนั้น ส่วน NVIDIA แบ่งบูธให้ทีมที่เขาสนับสนุนมาโชว์ มีโดรนที่บินเองได้กับหุ่นยนต์หมาที่ฝึกใน Isaac พอไปฮอลล์ 4 ก็เจอแท็กซี่บินได้ของอินเดีย กับ Mappls แผนที่ของอินเดียเอง ซึ่งผมอยู่ตรงนั้นนานมาก",
            "พอเดินกลับมาที่ Google คนเต็มบูธเลยครับ ที่แท้ CEO ของ Google มา ผมเคยเซลฟีกับ Tim Cook มาแล้ว เลยอยากลองอีก แต่รอบนี้เขากั้นไว้ไม่ให้เข้า",
          ],
        },
        shots: [
          { name: "drone", en: "The self-flying drone at the NVIDIA booth.", th: "โดรนบินอัตโนมัติที่บูธ NVIDIA" },
          { name: "robot-dog", en: "The robot dog, trained in simulation first.", th: "หุ่นยนต์หมาที่ฝึกในโลกจำลองมาก่อน" },
        ],
      },
      {
        at: 2393,
        en: {
          title: "One day as a tourist",
          text: [
            "The last day was for Humayun's Tomb, which looks a lot like the Taj Mahal, and has very steep stairs. Then Akshardham, where security was stricter than any airport: no phone, no watch, no electronics at all.",
            "Getting back meant haggling with a tuk-tuk driver when neither of us understood much of the other. He said 400, I said 200, and he said yes. Then he took a detour to refuel without telling us.",
          ],
        },
        th: {
          title: "เป็นนักท่องเที่ยวหนึ่งวัน",
          text: [
            "วันสุดท้ายไปสุสานหุมายูนครับ คล้ายทัชมาฮาลมาก แล้วบันไดก็ชันมาก จากนั้นไปวัดอักษรธามที่ตรวจเข้มกว่าสนามบินอีก โทรศัพท์ นาฬิกา อุปกรณ์อิเล็กทรอนิกส์ทุกอย่างเอาเข้าไม่ได้เลย",
            "ขากลับต่อราคากับคนขับตุ๊กตุ๊กทั้งที่ฟังกันไม่ค่อยรู้เรื่อง เขาบอก 400 ผมบอก 200 เขาก็โอเค แล้วก็พาออกนอกทางโดยไม่บอกอะไร ที่แท้แวะเติมแก๊สครับ",
          ],
        },
        shots: [
          { name: "tomb-gate", en: "The gate on the way in.", th: "ประตูทางเข้า" },
          { name: "humayuns-tomb", en: "Humayun's Tomb.", th: "สุสานหุมายูน" },
        ],
      },
      {
        at: 2806,
        en: {
          title: "Four power banks",
          text: [
            "I had packed four power banks, two for the project and two for me, and forgot some were in a box, in a box, in a box in my checked suitcase. At the airport they called my name.",
            "I sat at a computer in an upstairs room and watched over a video call as staff downstairs opened my bag. They found them, had me sign, and threw them away. That was my goodbye to India.",
            "I have entered more than a hundred competitions, which is why I built Dekport, a site for finding competitions and camps. If any of this sounds fun, start there. And pack your power banks in your carry-on.",
          ],
        },
        th: {
          title: "พาวเวอร์แบงก์สี่ก้อน",
          text: [
            "ผมเอาพาวเวอร์แบงก์ไปสี่ก้อน สองก้อนสำหรับงาน อีกสองก้อนสำหรับตัวเอง แล้วดันลืมไว้ในกล่องที่อยู่ในกล่อง ที่อยู่ในกล่องในกระเป๋าเดินทางอีกที พอถึงสนามบินเขาก็ประกาศชื่อผมเลย",
            "เขาพาไปนั่งหน้าคอม วิดีโอคอลกับห้องข้างล่างที่กำลังเปิดกระเป๋าผม พอเจอก็ให้เซ็น แล้วก็โยนทิ้งเลย น่ากลัวมากครับ",
            "ผมแข่งมาเกินร้อยงานแล้ว เลยทำ Dekport ไว้ให้หางานแข่งกับค่าย ใครอยากลองเริ่มจากตรงนั้นได้ครับ แล้วก็อย่าลืมเอาพาวเวอร์แบงก์ใส่กระเป๋าถือขึ้นเครื่องด้วย",
          ],
        },
      },
    ],
  },
];
