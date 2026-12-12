// Round 120Q (2026-12-12). The FAQ in one place for the page and for its FAQPage structured data, so the answer a search engine shows is the
// answer the page shows. The old FAQ (RCT Ecosystem, Specialist Studio, "74%", uptime, Intent Farming) is archived in
// _archive/unused-routes/faq-2026-12-12. Every answer follows what the code does on 2026-12-12; numbers link to their evidence on the page.

export type FaqItem = { q: { en: string; th: string }; a: { en: string; th: string } }
export type FaqGroup = { id: string; title: { en: string; th: string }; items: FaqItem[] }

const GH = "https://github.com/delentia-labs/Delentia-OS"

export const FAQ: FaqGroup[] = [
  {
    id: "what",
    title: { en: "What it is", th: "มันคืออะไร" },
    items: [
      {
        q: { en: "What is Delentia OS?", th: "Delentia OS คืออะไร" },
        a: {
          en: "A self-hosted AI agent runtime. The agent loop, its tools, memory, skills, chat channels, schedules and subagents run inside it, on your machine. The model proposes. Your rules and your signature decide what actually happens, and every action leaves a record you can verify.",
          th: "ระบบรัน AI agent ที่ติดตั้งบนเครื่องของคุณเอง ลูปของ agent เครื่องมือ ความจำ skill ช่องแชต ตารางเวลา และ subagent ทำงานอยู่ข้างใน โมเดลเป็นผู้เสนอ กฎและลายเซ็นของคุณเป็นผู้ตัดสินว่าอะไรจะเกิดขึ้นจริง และทุกการกระทำทิ้งบันทึกที่ตรวจย้อนหลังได้",
        },
      },
      {
        q: { en: "Is it an operating system?", th: "มันเป็นระบบปฏิบัติการไหม" },
        a: {
          en: "No. \"OS\" is the brand. Technically it is an agent runtime that runs on top of Windows, Linux or (untested) macOS.",
          th: "ไม่ใช่ คำว่า OS เป็นชื่อแบรนด์ ในทางเทคนิคมันคือระบบรัน agent ที่ทำงานบน Windows, Linux หรือ macOS (ยังไม่เคยทดสอบบน macOS)",
        },
      },
      {
        q: { en: "Who builds it?", th: "ใครสร้าง" },
        a: {
          en: "One person, Ittirit Saengow, who directs AI coding assistants rather than writing the code line by line. Many commits carry a Co-Authored-By trailer, and the whole history is public. There is no team and no support contract.",
          th: "คนเดียว คือ อิทธิฤทธิ์ แซ่โง้ว ซึ่งสั่งงานผู้ช่วยเขียนโค้ด AI แทนการเขียนโค้ดเองทีละบรรทัด หลาย commit มีบรรทัด Co-Authored-By และประวัติทั้งหมดเปิดให้ดูได้ ไม่มีทีมและไม่มีสัญญาบริการ",
        },
      },
      {
        q: { en: "Is it free? Is there a paid or enterprise plan?", th: "ใช้ฟรีไหม มีแผนเสียเงินหรือแผนองค์กรไหม" },
        a: {
          en: "The runtime is free and open source under Apache 2.0. There is no paid plan, no hosted service, no sign-up and no SLA. Everything runs on your own machine.",
          th: "ตัวระบบใช้ฟรีและเป็นโอเพนซอร์สภายใต้ Apache 2.0 ไม่มีแผนเสียเงิน ไม่มีบริการโฮสต์ ไม่ต้องสมัคร และไม่มี SLA ทุกอย่างรันบนเครื่องของคุณเอง",
        },
      },
    ],
  },
  {
    id: "decides",
    title: { en: "How it decides", th: "มันตัดสินอย่างไร" },
    items: [
      {
        q: { en: "What is the FDIA Equation, and what is A?", th: "สมการ FDIA คืออะไร และ A คืออะไร" },
        a: {
          en: "F = (D^I) × A. F is the outcome that actually happens, D is the data, I is the intent and A is the Architect: the person who allows an effect and answers for it. If A is 0, F is 0. In the runtime, A is your policy plus your signature: no score, and no confident model, can stand in for it.",
          th: "F = (D^I) × A โดย F คืออนาคตที่เกิดขึ้นจริง D คือข้อมูล I คือเจตนา และ A คือ Architect ผู้อนุญาตให้ผลเกิดขึ้นและรับผิดชอบต่อผลนั้น ถ้า A เป็น 0 แล้ว F ก็เป็น 0 ในตัวระบบ A คือนโยบายของคุณบวกลายเซ็นของคุณ ไม่มีคะแนนใดหรือโมเดลที่มั่นใจแค่ไหนแทนที่ได้",
        },
      },
      {
        q: { en: "What does \"one gate in both directions\" mean?", th: "\"ประตูเดียว ทั้งสองทิศทาง\" หมายความว่าอะไร" },
        a: {
          en: "The same rules judge what your own agent wants to do and what arrives from outside: a web page or file it reads, a webhook, a chat message, a person or program calling the API, another AI calling your tools through Delentia Guard, or an outside program that signs each request with its own key. The page \"Both directions\" lists every way in and its evidence.",
          th: "กฎชุดเดียวกันตัดสินทั้งสิ่งที่ agent ของคุณอยากทำเอง และสิ่งที่มาจากภายนอก เช่น หน้าเว็บหรือไฟล์ที่ agent อ่าน webhook ข้อความในแชต คนหรือโปรแกรมที่เรียก API, AI ตัวอื่นที่เรียกเครื่องมือของคุณผ่าน Delentia Guard หรือโปรแกรมภายนอกที่ลงนามทุกคำขอด้วยกุญแจของตัวเอง หน้า \"ทั้งสองทิศทาง\" มีรายการทุกช่องทางเข้าพร้อมหลักฐาน",
        },
      },
      {
        q: { en: "Does the AI have to wait for me all the time?", th: "AI ต้องรอผมตลอดเวลาไหม" },
        a: {
          en: "No. Reading and searching run on their own. What waits is anything that can change or send something: per action, or one signature for a whole numbered plan if you turn plan-first on.",
          th: "ไม่ การอ่านและการค้นหาทำได้เอง สิ่งที่ต้องรอคือสิ่งที่เปลี่ยนแปลงหรือส่งอะไรออกไปได้ รอทีละการกระทำ หรือถ้าเปิด plan-first ก็เซ็นครั้งเดียวสำหรับแผนทั้งชุดที่มีลำดับขั้น",
        },
      },
      {
        q: { en: "Can it send an email for me?", th: "มันส่งอีเมลแทนผมได้ไหม" },
        a: {
          en: "It drafts; you sign that exact draft (recipients, subject, body); then the runtime sends it, at most once. Change one word and it needs a new signature. This is in 2.4.6 and later. There is no tool that pays.",
          th: "มันร่าง คุณลงนามร่างนั้นตรงทุกตัวอักษร (ผู้รับ หัวเรื่อง เนื้อความ) แล้วระบบจึงส่ง ไม่เกินหนึ่งครั้ง ถ้าแก้แม้แต่คำเดียวต้องเซ็นใหม่ มีตั้งแต่รุ่น 2.4.6 ขึ้นไป และไม่มีเครื่องมือที่จ่ายเงิน",
        },
      },
      {
        q: { en: "If I say \"do not change X\", is that enforced?", th: "ถ้าผมบอกว่า \"ห้ามแก้ X\" ระบบบังคับจริงไหม" },
        a: {
          en: "For the kinds a rule can read, yes, before the action: a named file, the tests, the config, or any file, in English or Thai. A matching write is refused and the refusal quotes your words. A constraint about how to answer, such as \"keep it short\", is only checked afterwards.",
          th: "สำหรับแบบที่กฎอ่านได้ บังคับก่อนลงมือ ได้แก่ ไฟล์ที่ระบุชื่อ เทสต์ config หรือไฟล์ใด ๆ ทั้งภาษาอังกฤษและภาษาไทย การเขียนที่ขัดข้อห้ามถูกปฏิเสธโดยอ้างคำพูดของคุณ ส่วนข้อห้ามเรื่องวิธีตอบ เช่น \"ตอบสั้น ๆ\" ตรวจหลังจบงานเท่านั้น",
        },
      },
      {
        q: { en: "What is RCT-7?", th: "RCT-7 คืออะไร" },
        a: {
          en: "Reverse Component Thinking, the creator's seven-step way of working: observe, analyse, deconstruct, reason backward from the wanted result, find the core intent, show the plan before building, and compare the result with the intent. The runtime implements parts of it; steps 4 to 7 do not yet meet the creator's definition.",
          th: "Reverse Component Thinking วิธีคิดเจ็ดขั้นของผู้สร้าง: สังเกต วิเคราะห์ แยกส่วน คิดย้อนจากผลที่ต้องการ หาเจตนาหลัก แสดงแผนก่อนสร้าง และเทียบผลกับเจตนา ตัวระบบทำได้บางส่วน ขั้นที่ 4 ถึง 7 ยังไม่ถึงนิยามของผู้สร้าง",
        },
      },
    ],
  },
  {
    id: "evidence",
    title: { en: "Evidence and limits", th: "หลักฐานและข้อจำกัด" },
    items: [
      {
        q: { en: "Does it make a model better at tasks?", th: "มันทำให้โมเดลทำงานเก่งขึ้นไหม" },
        a: {
          en: "That has not been shown. Hosted models have driven it only in short, pre-registered runs, and the comparison with a plain agent that has the same approval step has not been run yet. What is measured is the control: what runs, what waits and what is recorded.",
          th: "ยังไม่มีหลักฐาน โมเดลแบบโฮสต์ขับระบบนี้เฉพาะในการรันสั้น ๆ ที่เขียนเกณฑ์ไว้ก่อน และการเทียบกับ agent ธรรมดาที่มีขั้นอนุมัติเหมือนกันยังไม่ได้รัน สิ่งที่วัดแล้วคือการควบคุม: อะไรรัน อะไรรอ และอะไรถูกบันทึก",
        },
      },
      {
        q: { en: "Does it stop prompt injection?", th: "มันกัน prompt injection ได้ไหม" },
        a: {
          en: "It stops what a tricked model tries to do, not the trick. Once outside text has been read, anything that could change or send something needs your signature. A poisoned page can still make an answer wrong.",
          th: "มันกั้นสิ่งที่โมเดลซึ่งถูกหลอกพยายามทำ ไม่ได้กั้นการถูกหลอก หลังจากอ่านข้อความภายนอกแล้ว ทุกอย่างที่เปลี่ยนแปลงหรือส่งออกได้ต้องรอลายเซ็นของคุณ แต่หน้าเว็บที่มีพิษยังทำให้คำตอบผิดได้",
        },
      },
      {
        q: { en: "Is the log tamper-proof?", th: "บันทึกแก้ไขไม่ได้เลยใช่ไหม" },
        a: {
          en: "No. It is tamper-evident: each row is hashed to the one before and signed, so an edited row is found. Someone who controls the machine could rewrite the whole log unless an outside witness holds a recent copy of its head. Witnesses exist but are off until you configure them.",
          th: "ไม่ใช่ มันตรวจพบการแก้ไขได้ แต่ละแถวผูก hash กับแถวก่อนหน้าและลงนาม แถวที่ถูกแก้จึงถูกพบ แต่คนที่คุมเครื่องได้ยังเขียนบันทึกใหม่ทั้งหมดได้ ถ้าไม่มีพยานภายนอกถือหัวของบันทึกล่าสุดไว้ พยานภายนอกมีแล้วแต่ปิดไว้จนกว่าคุณจะตั้งค่า",
        },
      },
      {
        q: { en: "Does it help with PDPA, GDPR or AI rules?", th: "มันช่วยเรื่อง PDPA, GDPR หรือกฎ AI ไหม" },
        a: {
          en: "It is designed to support several duties and is certified for none. A sovereignty policy checks every model call before it leaves, a person can be erased by destroying their key, and a human approves before an effect. Compliance belongs to your organisation and your deployment.",
          th: "ออกแบบมาเพื่อช่วยหลายหน้าที่ แต่ไม่ได้รับการรับรองใด ๆ นโยบายอธิปไตยข้อมูลตรวจทุกการเรียกโมเดลก่อนส่งออก ลบข้อมูลของบุคคลได้ด้วยการทำลายกุญแจของคนนั้น และมีคนอนุมัติก่อนเกิดผล การปฏิบัติตามกฎเป็นเรื่องขององค์กรและการติดตั้งของคุณ",
        },
      },
      {
        q: { en: "Why were HexaCore, the 74% figure and \"62 microservices\" withdrawn?", th: "ทำไม HexaCore ตัวเลข 74% และ \"62 microservices\" ถึงถูกถอน" },
        a: {
          en: "They were withdrawn. HexaCore was a planned roster of seven models that never ran; 74% and similar compression figures were not measured the way they were stated; the count of private services was not a production figure. The Corrections page lists every withdrawn claim and why.",
          th: "ถอนแล้ว HexaCore เป็นรายชื่อโมเดลเจ็ดตัวที่วางแผนไว้แต่ไม่เคยรัน ตัวเลข 74% และตัวเลขการบีบอัดทำนองเดียวกันไม่ได้วัดอย่างที่เขียนไว้ และจำนวนบริการส่วนตัวไม่ใช่ตัวเลขของระบบที่ใช้งานจริง หน้า \"การแก้ไขข้อมูล\" มีรายการทุกข้อความที่ถอนพร้อมเหตุผล",
        },
      },
    ],
  },
  {
    id: "install",
    title: { en: "Installing and using it", th: "การติดตั้งและใช้งาน" },
    items: [
      {
        q: { en: "What do I need?", th: "ต้องมีอะไรบ้าง" },
        a: {
          en: "On Windows, the installer (no Python needed); elsewhere, Python 3.10 or newer and pip install delentia-os. The two-minute demo needs no model and no key. A real run needs a model: a local one on a CPU works but is slow, or use any OpenAI-compatible endpoint. No GPU and no account are required. macOS has not been tested.",
          th: "บน Windows ใช้ตัวติดตั้ง (ไม่ต้องมี Python) ระบบอื่นใช้ Python 3.10 ขึ้นไปแล้ว pip install delentia-os เดโมสองนาทีไม่ต้องมีโมเดลและไม่ต้องมีกุญแจ การใช้งานจริงต้องมีโมเดล ใช้โมเดลในเครื่องบน CPU ได้แต่ช้า หรือใช้ endpoint ที่เข้ากับ OpenAI ได้ ไม่ต้องมี GPU และไม่ต้องมีบัญชี ยังไม่เคยทดสอบบน macOS",
        },
      },
      {
        q: { en: "Is it safe to point at my real files?", th: "ใช้กับไฟล์จริงของผมได้ปลอดภัยไหม" },
        a: {
          en: "Treat it as experimental. Writes and sends wait for your signature, but the local shell tool is not a sandbox: it runs as your user. Start in a copy or a new folder, and keep approver keys on another device.",
          th: "ให้ถือว่าเป็นงานทดลอง การเขียนและการส่งต้องรอลายเซ็นของคุณ แต่เครื่องมือ shell ในเครื่องไม่ใช่ sandbox มันรันด้วยสิทธิ์ผู้ใช้ของคุณ เริ่มจากสำเนาหรือโฟลเดอร์ใหม่ และเก็บกุญแจผู้อนุมัติไว้บนอุปกรณ์อื่น",
        },
      },
      {
        q: { en: "Where do I report a problem or a bypass?", th: "รายงานปัญหาหรือช่องโหว่ได้ที่ไหน" },
        a: {
          en: "Install reports and ordinary issues go to GitHub issues. A way around the gate goes to GitHub's private vulnerability reporting, as SECURITY.md says, not to a public issue.",
          th: "รายงานการติดตั้งและปัญหาทั่วไปส่งที่ GitHub issues ส่วนวิธีที่หลบประตูได้ให้ส่งผ่านการรายงานช่องโหว่แบบส่วนตัวของ GitHub ตามที่ SECURITY.md บอก ไม่ใช่ issue สาธารณะ",
        },
      },
    ],
  },
]

export const FAQ_LINKS = {
  both: "/both-directions",
  corrections: "/corrections",
  benchmark: "/benchmark",
  repo: GH,
  limits: `${GH}/blob/main/docs/KNOWN_LIMITATIONS.md`,
  security: `${GH}/blob/main/SECURITY.md`,
}
