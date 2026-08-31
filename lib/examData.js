// lib/examData.js
// ชุดข้อสอบ TOEIC Reading (Part 5-7) ที่แต่งขึ้นใหม่ทั้งหมด (ไม่ได้ copy จากแหล่งไหน)
// ใช้เป็นชุดฝึกเริ่มต้นของแอป ไม่ต้องพึ่ง AI parse PDF สดๆ อีกต่อไป
// โครงสร้างเดียวกับที่ /api/parse-exam เคยคืนกลับมา เพื่อให้ใช้ร่วมกับ randomize.js เดิมได้เลย

export const defaultExamPassages = [
  // ===== PART 5: Incomplete Sentences (Grammar/Vocabulary) =====
  {
    passage_id: "p5-1",
    part: "5",
    passage_type: "none",
    passage_text: "",
    questions: [
      {
        q_id: "q101",
        question_number: 101,
        question: "The marketing team ------ the new product line at the trade show next month.",
        choices: { A: "presented", B: "presenting", C: "will present", D: "presentation" },
        correct_answer: "C",
      },
    ],
  },
  {
    passage_id: "p5-2",
    part: "5",
    passage_type: "none",
    passage_text: "",
    questions: [
      {
        q_id: "q102",
        question_number: 102,
        question: "Employees who arrive late ------ notify their supervisor immediately.",
        choices: { A: "must", B: "should to", C: "has to", D: "is required" },
        correct_answer: "A",
      },
    ],
  },
  {
    passage_id: "p5-3",
    part: "5",
    passage_type: "none",
    passage_text: "",
    questions: [
      {
        q_id: "q103",
        question_number: 103,
        question: "The report was written ------ by the finance department before the deadline.",
        choices: { A: "careful", B: "carefully", C: "care", D: "carefulness" },
        correct_answer: "B",
      },
    ],
  },
  {
    passage_id: "p5-4",
    part: "5",
    passage_type: "none",
    passage_text: "",
    questions: [
      {
        q_id: "q104",
        question_number: 104,
        question: "Ms. Tanaka has worked at this company ------ over ten years.",
        choices: { A: "since", B: "for", C: "during", D: "while" },
        correct_answer: "B",
      },
    ],
  },
  {
    passage_id: "p5-5",
    part: "5",
    passage_type: "none",
    passage_text: "",
    questions: [
      {
        q_id: "q105",
        question_number: 105,
        question: "The proposal ------ by the board will be implemented next quarter.",
        choices: { A: "approve", B: "approved", C: "approving", D: "approves" },
        correct_answer: "B",
      },
    ],
  },
  {
    passage_id: "p5-6",
    part: "5",
    passage_type: "none",
    passage_text: "",
    questions: [
      {
        q_id: "q106",
        question_number: 106,
        question: "Please make sure that all documents are submitted ------ the end of the day.",
        choices: { A: "by", B: "until", C: "since", D: "from" },
        correct_answer: "A",
      },
    ],
  },
  {
    passage_id: "p5-7",
    part: "5",
    passage_type: "none",
    passage_text: "",
    questions: [
      {
        q_id: "q107",
        question_number: 107,
        question: "The new software is much ------ than the previous version.",
        choices: { A: "efficient", B: "more efficient", C: "most efficient", D: "efficiently" },
        correct_answer: "B",
      },
    ],
  },
  {
    passage_id: "p5-8",
    part: "5",
    passage_type: "none",
    passage_text: "",
    questions: [
      {
        q_id: "q108",
        question_number: 108,
        question: "Neither the manager nor the employees ------ aware of the schedule change.",
        choices: { A: "is", B: "was", C: "were", D: "has been" },
        correct_answer: "C",
      },
    ],
  },
  {
    passage_id: "p5-9",
    part: "5",
    passage_type: "none",
    passage_text: "",
    questions: [
      {
        q_id: "q109",
        question_number: 109,
        question: "The conference room is currently ------ for a client meeting.",
        choices: { A: "use", B: "used", C: "using", D: "uses" },
        correct_answer: "B",
      },
    ],
  },
  {
    passage_id: "p5-10",
    part: "5",
    passage_type: "none",
    passage_text: "",
    questions: [
      {
        q_id: "q110",
        question_number: 110,
        question: "------ the heavy rain, the outdoor event proceeded as scheduled.",
        choices: { A: "Although", B: "Despite", C: "Because", D: "Unless" },
        correct_answer: "B",
      },
    ],
  },
  {
    passage_id: "p5-11",
    part: "5",
    passage_type: "none",
    passage_text: "",
    questions: [
      {
        q_id: "q111",
        question_number: 111,
        question: "All new employees will receive an orientation packet ------ their first day.",
        choices: { A: "in", B: "on", C: "at", D: "for" },
        correct_answer: "B",
      },
    ],
  },
  {
    passage_id: "p5-12",
    part: "5",
    passage_type: "none",
    passage_text: "",
    questions: [
      {
        q_id: "q112",
        question_number: 112,
        question: "The company's profits have increased significantly ------ the last fiscal year.",
        choices: { A: "since", B: "for", C: "at", D: "on" },
        correct_answer: "A",
      },
    ],
  },
  {
    passage_id: "p5-13",
    part: "5",
    passage_type: "none",
    passage_text: "",
    questions: [
      {
        q_id: "q113",
        question_number: 113,
        question: "It is important that every employee ------ the safety guidelines.",
        choices: { A: "follow", B: "follows", C: "following", D: "followed" },
        correct_answer: "A",
      },
    ],
  },
  {
    passage_id: "p5-14",
    part: "5",
    passage_type: "none",
    passage_text: "",
    questions: [
      {
        q_id: "q114",
        question_number: 114,
        question: "The technician repaired the machine ------ than expected.",
        choices: { A: "fast", B: "faster", C: "fastest", D: "more fast" },
        correct_answer: "B",
      },
    ],
  },
  {
    passage_id: "p5-15",
    part: "5",
    passage_type: "none",
    passage_text: "",
    questions: [
      {
        q_id: "q115",
        question_number: 115,
        question: "------ the results of the survey, the company decided to redesign the product.",
        choices: { A: "Based on", B: "Basing", C: "Base", D: "To base" },
        correct_answer: "A",
      },
    ],
  },
  {
    passage_id: "p5-16",
    part: "5",
    passage_type: "none",
    passage_text: "",
    questions: [
      {
        q_id: "q116",
        question_number: 116,
        question: "The board members will vote ------ the merger proposal at tomorrow's meeting.",
        choices: { A: "about", B: "on", C: "into", D: "with" },
        correct_answer: "B",
      },
    ],
  },
  {
    passage_id: "p5-17",
    part: "5",
    passage_type: "none",
    passage_text: "",
    questions: [
      {
        q_id: "q117",
        question_number: 117,
        question: "All visitors must sign in ------ the security desk before entering the building.",
        choices: { A: "on", B: "in", C: "at", D: "to" },
        correct_answer: "C",
      },
    ],
  },
  {
    passage_id: "p5-18",
    part: "5",
    passage_type: "none",
    passage_text: "",
    questions: [
      {
        q_id: "q118",
        question_number: 118,
        question: "The workshop was ------ informative that many attendees requested a follow-up session.",
        choices: { A: "so", B: "such", C: "too", D: "very" },
        correct_answer: "A",
      },
    ],
  },
  {
    passage_id: "p5-19",
    part: "5",
    passage_type: "none",
    passage_text: "",
    questions: [
      {
        q_id: "q119",
        question_number: 119,
        question: "------ completing the training program, employees receive a certificate.",
        choices: { A: "Upon", B: "Among", C: "Between", D: "Within" },
        correct_answer: "A",
      },
    ],
  },
  {
    passage_id: "p5-20",
    part: "5",
    passage_type: "none",
    passage_text: "",
    questions: [
      {
        q_id: "q120",
        question_number: 120,
        question: "The customer service team responded to complaints ------ than usual this week.",
        choices: { A: "quick", B: "quickly", C: "more quickly", D: "quickest" },
        correct_answer: "C",
      },
    ],
  },
  {
    passage_id: "p5-21",
    part: "5",
    passage_type: "none",
    passage_text: "",
    questions: [
      {
        q_id: "q121",
        question_number: 121,
        question: "Each department is responsible for ------ its own budget.",
        choices: { A: "manage", B: "managing", C: "managed", D: "to manage" },
        correct_answer: "B",
      },
    ],
  },
  {
    passage_id: "p5-22",
    part: "5",
    passage_type: "none",
    passage_text: "",
    questions: [
      {
        q_id: "q122",
        question_number: 122,
        question: "The shipment will arrive ------ Tuesday, provided there are no delays.",
        choices: { A: "at", B: "in", C: "on", D: "by" },
        correct_answer: "C",
      },
    ],
  },
  {
    passage_id: "p5-23",
    part: "5",
    passage_type: "none",
    passage_text: "",
    questions: [
      {
        q_id: "q123",
        question_number: 123,
        question: "The new policy applies to ------ employee, regardless of position.",
        choices: { A: "every", B: "all", C: "most", D: "each of" },
        correct_answer: "A",
      },
    ],
  },
  {
    passage_id: "p5-24",
    part: "5",
    passage_type: "none",
    passage_text: "",
    questions: [
      {
        q_id: "q124",
        question_number: 124,
        question: "------ the survey results are finalized, we will share them with the team.",
        choices: { A: "Once", B: "Despite", C: "Instead of", D: "Regarding" },
        correct_answer: "A",
      },
    ],
  },
  {
    passage_id: "p5-25",
    part: "5",
    passage_type: "none",
    passage_text: "",
    questions: [
      {
        q_id: "q125",
        question_number: 125,
        question: "The director praised the staff for their ------ during the busy holiday season.",
        choices: { A: "dedicate", B: "dedicated", C: "dedication", D: "dedicating" },
        correct_answer: "C",
      },
    ],
  },
  {
    passage_id: "p5-26",
    part: "5",
    passage_type: "none",
    passage_text: "",
    questions: [
      {
        q_id: "q126",
        question_number: 126,
        question: "Customers can return items within 30 days ------ a valid receipt.",
        choices: { A: "with", B: "unless", C: "despite", D: "although" },
        correct_answer: "A",
      },
    ],
  },
  {
    passage_id: "p5-27",
    part: "5",
    passage_type: "none",
    passage_text: "",
    questions: [
      {
        q_id: "q127",
        question_number: 127,
        question: "The presentation covered ------ topics, including sales trends and customer feedback.",
        choices: { A: "a few", B: "little", C: "much", D: "less" },
        correct_answer: "A",
      },
    ],
  },
  {
    passage_id: "p5-28",
    part: "5",
    passage_type: "none",
    passage_text: "",
    questions: [
      {
        q_id: "q128",
        question_number: 128,
        question: "This model comes ------ two color options: black and silver.",
        choices: { A: "at", B: "in", C: "on", D: "by" },
        correct_answer: "B",
      },
    ],
  },
  {
    passage_id: "p5-29",
    part: "5",
    passage_type: "none",
    passage_text: "",
    questions: [
      {
        q_id: "q129",
        question_number: 129,
        question: "The manager asked ------ the report before submitting it to headquarters.",
        choices: { A: "review", B: "reviewing", C: "to review", D: "reviewed" },
        correct_answer: "C",
      },
    ],
  },
  {
    passage_id: "p5-30",
    part: "5",
    passage_type: "none",
    passage_text: "",
    questions: [
      {
        q_id: "q130",
        question_number: 130,
        question: "Staff members are encouraged to ------ any safety concerns to their supervisor.",
        choices: { A: "report", B: "reports", C: "reported", D: "reporting" },
        correct_answer: "A",
      },
    ],
  },

  // ===== PART 6: Text Completion =====
  {
    passage_id: "p6-1",
    part: "6",
    passage_type: "single",
    passage_text: `To: All Staff
From: Human Resources
Subject: Office Relocation Notice

We are pleased to announce that our company will be relocating to a new office located ------ (131) 15 Oak Street starting next month. The new location offers a much larger workspace and ------ (132) parking facilities for all employees.

Please note that the moving date has been ------ (133) to March 3rd due to renovation delays. ------ (134)

We appreciate your patience during this transition.`,
    passage_translation: `ถึง: พนักงานทุกคน
จาก: ฝ่ายทรัพยากรบุคคล
เรื่อง: แจ้งย้ายสำนักงาน

เรายินดีที่จะประกาศว่าบริษัทของเราจะย้ายไปยังสำนักงานใหม่ที่ตั้งอยู่เลขที่ 15 ถนนโอ๊ค เริ่มตั้งแต่เดือนหน้า สถานที่ใหม่มีพื้นที่ทำงานที่กว้างขวางกว่าเดิมมาก และมีสิ่งอำนวยความสะดวกด้านที่จอดรถที่ปรับปรุงแล้วสำหรับพนักงานทุกคน

โปรดทราบว่าวันย้ายได้ถูกเลื่อนออกไปเป็นวันที่ 3 มีนาคม เนื่องจากความล่าช้าในการปรับปรุงสถานที่ กำหนดการย้ายอย่างละเอียดจะถูกส่งออกในสัปดาห์หน้า

เราขอขอบคุณสำหรับความอดทนของทุกท่านในช่วงเปลี่ยนผ่านนี้`,
    questions: [
      {
        q_id: "q131",
        question_number: 131,
        question: "(131)",
        choices: { A: "at", B: "on", C: "in", D: "to" },
        correct_answer: "A",
      },
      {
        q_id: "q132",
        question_number: 132,
        question: "(132)",
        choices: { A: "improve", B: "improved", C: "improving", D: "improvement" },
        correct_answer: "B",
      },
      {
        q_id: "q133",
        question_number: 133,
        question: "(133)",
        choices: { A: "postpone", B: "postponed", C: "postponing", D: "postponement" },
        correct_answer: "B",
      },
      {
        q_id: "q134",
        question_number: 134,
        question: "(134) เลือกประโยคที่เหมาะสมที่สุดสำหรับเติมในช่องว่าง",
        choices: {
          A: "The old office will be demolished immediately.",
          B: "All employees are required to attend the annual conference.",
          C: "A detailed moving schedule will be sent out next week.",
          D: "The company picnic has been rescheduled as well.",
        },
        correct_answer: "C",
      },
    ],
  },
  {
    passage_id: "p6-2",
    part: "6",
    passage_type: "single",
    passage_text: `Greenfield Appliances is excited to introduce our newest addition to the kitchen line: the EcoChef 3000. This energy-efficient oven uses 30% ------ (135) electricity than standard models while cooking food just as quickly.

The EcoChef 3000 will be ------ (136) in stores nationwide beginning next month. ------ (137)

Customers who purchase before the end of the month will receive a free set of cookware.

For more information, please ------ (138) our website or contact your local retailer.`,
    passage_translation: `กรีนฟิลด์ แอพพลายแอนซ์ มีความยินดีที่จะแนะนำผลิตภัณฑ์ใหม่ล่าสุดในสายผลิตภัณฑ์ครัวเรือน: EcoChef 3000 เตาอบประหยัดพลังงานรุ่นนี้ใช้ไฟฟ้าน้อยกว่ารุ่นมาตรฐานถึง 30% ในขณะที่ยังคงปรุงอาหารได้รวดเร็วเช่นเดิม

EcoChef 3000 จะวางจำหน่ายตามร้านค้าทั่วประเทศเริ่มตั้งแต่เดือนหน้า โปรโมชันพิเศษนี้จะไม่มีการจัดขึ้นซ้ำอีก

ลูกค้าที่ซื้อก่อนสิ้นเดือนจะได้รับชุดเครื่องครัวฟรี

สำหรับข้อมูลเพิ่มเติม กรุณาเยี่ยมชมเว็บไซต์ของเราหรือติดต่อร้านค้าตัวแทนจำหน่ายใกล้บ้านท่าน`,
    questions: [
      {
        q_id: "q135",
        question_number: 135,
        question: "(135)",
        choices: { A: "less", B: "little", C: "fewer", D: "least" },
        correct_answer: "A",
      },
      {
        q_id: "q136",
        question_number: 136,
        question: "(136)",
        choices: { A: "available", B: "availability", C: "avail", D: "availably" },
        correct_answer: "A",
      },
      {
        q_id: "q137",
        question_number: 137,
        question: "(137) เลือกประโยคที่เหมาะสมที่สุดสำหรับเติมในช่องว่าง",
        choices: {
          A: "The company was founded in 1998.",
          B: "This limited-time offer will not be repeated.",
          C: "Our headquarters are located in Chicago.",
          D: "The warranty covers parts and labor for two years.",
        },
        correct_answer: "B",
      },
      {
        q_id: "q138",
        question_number: 138,
        question: "(138)",
        choices: { A: "visit", B: "visiting", C: "visited", D: "visits" },
        correct_answer: "A",
      },
    ],
  },

  {
    passage_id: "p6-3",
    part: "6",
    passage_type: "single",
    passage_text: `MEMO

To: All Department Heads
From: Operations Office
Subject: Updated Remote Work Policy

Starting next month, employees ------ (139) work from home up to two days per week, subject to manager approval. This change is intended to improve work-life balance ------ (140) maintaining team productivity.

Employees who wish to participate should submit a request form to their direct supervisor. ------ (141)

All remote work arrangements will be reviewed ------ (142) every six months to ensure they continue to meet business needs.`,
    passage_translation: `บันทึกข้อความ

ถึง: หัวหน้าแผนกทุกท่าน
จาก: สำนักงานปฏิบัติการ
เรื่อง: อัปเดตนโยบายการทำงานทางไกล

เริ่มตั้งแต่เดือนหน้า พนักงานจะได้รับอนุญาตให้ทำงานจากที่บ้านได้สูงสุด 2 วันต่อสัปดาห์ โดยต้องได้รับการอนุมัติจากผู้จัดการ การเปลี่ยนแปลงนี้มีจุดประสงค์เพื่อปรับปรุงสมดุลระหว่างชีวิตและการทำงาน ในขณะที่ยังคงรักษาประสิทธิภาพการทำงานของทีมไว้

พนักงานที่ต้องการเข้าร่วมควรส่งแบบฟอร์มคำขอไปยังหัวหน้างานโดยตรง คำขอควรส่งล่วงหน้าอย่างน้อยหนึ่งสัปดาห์

การจัดการทำงานทางไกลทั้งหมดจะได้รับการทบทวนประมาณทุกหกเดือน เพื่อให้แน่ใจว่ายังคงตอบสนองความต้องการทางธุรกิจ`,
    questions: [
      {
        q_id: "q139",
        question_number: 139,
        question: "(139)",
        choices: { A: "allow", B: "allowed", C: "will be allowed", D: "allowing" },
        correct_answer: "C",
      },
      {
        q_id: "q140",
        question_number: 140,
        question: "(140)",
        choices: { A: "while", B: "despite", C: "because", D: "unless" },
        correct_answer: "A",
      },
      {
        q_id: "q141",
        question_number: 141,
        question: "(141) เลือกประโยคที่เหมาะสมที่สุดสำหรับเติมในช่องว่าง",
        choices: {
          A: "The office will be closed for renovations next week.",
          B: "Requests should be submitted at least one week in advance.",
          C: "All employees must attend the annual safety training.",
          D: "The company cafeteria has new menu options.",
        },
        correct_answer: "B",
      },
      {
        q_id: "q142",
        question_number: 142,
        question: "(142)",
        choices: { A: "approximate", B: "approximately", C: "approximation", D: "approximated" },
        correct_answer: "B",
      },
    ],
  },
  {
    passage_id: "p6-4",
    part: "6",
    passage_type: "single",
    passage_text: `Bellview Bookstore is proud to announce its Annual Spring Sale, ------ (143) from April 5th to April 12th. During this period, customers can enjoy discounts of up to 40% on selected titles.

Members of our loyalty program will receive an ------ (144) 10% off on top of the sale price. ------ (145)

To become a member, simply sign up at the checkout counter or ------ (146) our website. Membership is free and gives you access to exclusive discounts year-round.`,
    passage_translation: `ร้านหนังสือเบลวิว ภูมิใจเสนอเทศกาลลดราคาประจำฤดูใบไม้ผลิ จัดขึ้นตั้งแต่วันที่ 5 ถึง 12 เมษายน ในช่วงเวลาดังกล่าว ลูกค้าสามารถเพลิดเพลินกับส่วนลดสูงสุดถึง 40% สำหรับหนังสือที่ร่วมรายการ

สมาชิกโปรแกรมสะสมแต้มของเราจะได้รับส่วนลดเพิ่มอีก 10% นอกเหนือจากราคาลดพิเศษ โปรโมชันนี้ไม่สามารถใช้ร่วมกับโปรโมชันอื่นได้

หากต้องการเป็นสมาชิก เพียงสมัครที่จุดชำระเงินหรือเยี่ยมชมเว็บไซต์ของเรา การเป็นสมาชิกไม่มีค่าใช้จ่าย และให้สิทธิ์เข้าถึงส่วนลดพิเศษตลอดทั้งปี`,
    questions: [
      {
        q_id: "q143",
        question_number: 143,
        question: "(143)",
        choices: { A: "run", B: "running", C: "runs", D: "ran" },
        correct_answer: "B",
      },
      {
        q_id: "q144",
        question_number: 144,
        question: "(144)",
        choices: { A: "add", B: "additional", C: "addition", D: "additionally" },
        correct_answer: "B",
      },
      {
        q_id: "q145",
        question_number: 145,
        question: "(145) เลือกประโยคที่เหมาะสมที่สุดสำหรับเติมในช่องว่าง",
        choices: {
          A: "The store will be closed on public holidays.",
          B: "This offer cannot be combined with other promotions.",
          C: "New releases arrive every Tuesday.",
          D: "The store was established in 1985.",
        },
        correct_answer: "B",
      },
      {
        q_id: "q146",
        question_number: 146,
        question: "(146)",
        choices: { A: "visit", B: "visiting", C: "visited", D: "visits" },
        correct_answer: "A",
      },
    ],
  },

  // ===== PART 7: Reading Comprehension =====
  {
    passage_id: "p7-1",
    part: "7",
    passage_type: "single",
    passage_text: `Notice to All Residents

Sunview Apartments will conduct its annual fire safety inspection on Saturday, June 14th, from 9:00 A.M. to 3:00 P.M. Building management will visit each unit to check smoke detectors, fire extinguishers, and emergency exits.

Residents are asked to be present during the inspection or to leave a spare key with the front desk. Units that are not inspected during this period will be scheduled for a follow-up visit the following week.

If you have any questions, please contact the management office at extension 204.`,
    passage_translation: `ประกาศถึงผู้พักอาศัยทุกท่าน

อพาร์ตเมนต์ซันวิวจะดำเนินการตรวจสอบความปลอดภัยด้านอัคคีภัยประจำปีในวันเสาร์ที่ 14 มิถุนายน ตั้งแต่เวลา 9:00 น. ถึง 15:00 น. ฝ่ายบริหารอาคารจะเข้าตรวจแต่ละยูนิตเพื่อตรวจสอบเครื่องตรวจจับควัน ถังดับเพลิง และทางออกฉุกเฉิน

ขอให้ผู้พักอาศัยอยู่ที่ห้องพักในช่วงเวลาตรวจสอบ หรือฝากกุญแจสำรองไว้ที่แผนกต้อนรับ ยูนิตที่ไม่ได้รับการตรวจสอบในช่วงเวลาดังกล่าวจะถูกจัดตารางตรวจสอบใหม่ในสัปดาห์ถัดไป

หากมีข้อสงสัย กรุณาติดต่อสำนักงานบริหารอาคารที่หมายเลขต่อ 204`,
    questions: [
      {
        q_id: "q147",
        question_number: 147,
        question: "What is the purpose of the notice?",
        choices: {
          A: "To announce a rent increase",
          B: "To schedule a fire safety inspection",
          C: "To introduce new building staff",
          D: "To report a maintenance problem",
        },
        correct_answer: "B",
      },
      {
        q_id: "q148",
        question_number: 148,
        question: "What are residents asked to do if they will not be home during the inspection?",
        choices: {
          A: "Cancel the inspection",
          B: "Leave a key with the front desk",
          C: "Call extension 204 in advance",
          D: "Reschedule for the following month",
        },
        correct_answer: "B",
      },
      {
        q_id: "q149",
        question_number: 149,
        question:
          "According to the notice, what will happen to units that are not inspected during the scheduled period?",
        choices: {
          A: "They will be fined.",
          B: "They will be inspected the following week.",
          C: "They will lose their parking privileges.",
          D: "They will not be inspected at all.",
        },
        correct_answer: "B",
      },
    ],
  },
  {
    passage_id: "p7-2",
    part: "7",
    passage_type: "double",
    passage_text: `[Job Posting]
POSITION AVAILABLE: Marketing Coordinator
Brightline Media Co.

We are seeking a detail-oriented Marketing Coordinator to join our growing team. Responsibilities include managing social media accounts, coordinating promotional events, and assisting with monthly newsletters.

Requirements:
- Bachelor's degree in Marketing, Communications, or related field
- At least 2 years of relevant experience
- Strong written and verbal communication skills
- Proficiency in graphic design software is a plus

Interested candidates should send a resume and cover letter to hiring@brightlinemedia.com by July 10th. Only shortlisted candidates will be contacted for an interview.

[Email]
To: hiring@brightlinemedia.com
From: Sarah Kim
Subject: Marketing Coordinator Application

Dear Hiring Manager,

I am writing to apply for the Marketing Coordinator position advertised on your website. I have three years of experience in digital marketing and am currently pursuing a certificate in graphic design.

I have attached my resume and cover letter for your review. I would welcome the opportunity to discuss how my background in event coordination and social media management could contribute to your team.

I look forward to hearing from you.

Best regards,
Sarah Kim`,
    passage_translation: `[ประกาศรับสมัครงาน]
ตำแหน่งที่เปิดรับ: ผู้ประสานงานฝ่ายการตลาด
บริษัท ไบรท์ไลน์ มีเดีย

เรากำลังมองหาผู้ประสานงานฝ่ายการตลาดที่มีความละเอียดรอบคอบเพื่อร่วมทีมที่กำลังเติบโตของเรา หน้าที่รับผิดชอบ ได้แก่ การดูแลบัญชีโซเชียลมีเดีย การประสานงานกิจกรรมส่งเสริมการขาย และช่วยจัดทำจดหมายข่าวรายเดือน

คุณสมบัติ:
- ปริญญาตรีสาขาการตลาด นิเทศศาสตร์ หรือสาขาที่เกี่ยวข้อง
- มีประสบการณ์ที่เกี่ยวข้องอย่างน้อย 2 ปี
- ทักษะการสื่อสารทั้งการเขียนและการพูดที่ดี
- มีความสามารถด้านโปรแกรมกราฟิกดีไซน์จะพิจารณาเป็นพิเศษ

ผู้สนใจกรุณาส่งประวัติส่วนตัวและจดหมายสมัครงานมาที่ hiring@brightlinemedia.com ภายในวันที่ 10 กรกฎาคม จะติดต่อกลับเฉพาะผู้ที่ผ่านการคัดเลือกเบื้องต้นเท่านั้น

[อีเมล]
ถึง: hiring@brightlinemedia.com
จาก: Sarah Kim
เรื่อง: สมัครตำแหน่งผู้ประสานงานฝ่ายการตลาด

เรียนฝ่ายบุคคล

ดิฉันเขียนมาเพื่อสมัครตำแหน่งผู้ประสานงานฝ่ายการตลาดที่ประกาศไว้บนเว็บไซต์ของบริษัท ดิฉันมีประสบการณ์ด้านการตลาดดิจิทัลสามปี และกำลังศึกษาต่อประกาศนียบัตรด้านกราฟิกดีไซน์อยู่ในขณะนี้

ดิฉันได้แนบประวัติส่วนตัวและจดหมายสมัครงานมาเพื่อพิจารณา ดิฉันยินดีอย่างยิ่งหากมีโอกาสพูดคุยว่าประสบการณ์ด้านการจัดกิจกรรมและการดูแลโซเชียลมีเดียของดิฉันจะเป็นประโยชน์ต่อทีมของท่านอย่างไร

ขอแสดงความนับถือ
Sarah Kim`,
    questions: [
      {
        q_id: "q150",
        question_number: 150,
        question: "What is one responsibility of the Marketing Coordinator position?",
        choices: {
          A: "Managing the company's finances",
          B: "Coordinating promotional events",
          C: "Hiring new employees",
          D: "Designing the company website",
        },
        correct_answer: "B",
      },
      {
        q_id: "q151",
        question_number: 151,
        question: "What is required for the position?",
        choices: {
          A: "A master's degree",
          B: "Fluency in a second language",
          C: "At least 2 years of experience",
          D: "Certification in accounting",
        },
        correct_answer: "C",
      },
      {
        q_id: "q152",
        question_number: 152,
        question: "Why did Sarah Kim send the email?",
        choices: {
          A: "To request an interview time",
          B: "To apply for a job",
          C: "To ask about the company's products",
          D: "To complain about a service",
        },
        correct_answer: "B",
      },
      {
        q_id: "q153",
        question_number: 153,
        question: "What skill does Sarah mention that matches the job posting's preference?",
        choices: { A: "Graphic design", B: "Accounting", C: "Sales", D: "Translation" },
        correct_answer: "A",
      },
      {
        q_id: "q154",
        question_number: 154,
        question: "By what date should applications be submitted, according to the job posting?",
        choices: { A: "June 10th", B: "July 10th", C: "August 10th", D: "Not mentioned" },
        correct_answer: "B",
      },
    ],
  },
  {
    passage_id: "p7-3",
    part: "7",
    passage_type: "triple",
    passage_text: `[Advertisement]
Riverside Conference Center
Now booking event spaces for 2026!

Choose from three room options:
- The Oakroom (seats up to 50) - $200/day
- The Willow Hall (seats up to 150) - $450/day
- The Grand Pavilion (seats up to 300) - $800/day

All bookings include tables, chairs, and basic audio-visual equipment. Catering services are available upon request for an additional fee.

To reserve a space, email events@riversideconference.com or call (555) 019-2837.

[Email 1]
To: events@riversideconference.com
From: David Chen
Subject: Room Booking Inquiry

Hello,

I would like to book a room for a company training session on September 15th. We expect around 40 attendees. Could you let me know the total cost if we also add catering for lunch?

Thank you,
David Chen
Operations Manager, Fairport Logistics

[Email 2]
To: David Chen
From: Riverside Conference Center
Subject: RE: Room Booking Inquiry

Dear Mr. Chen,

Thank you for your inquiry. For a group of 40, we recommend the Oakroom. The room rental is $200 for the day. Lunch catering is $15 per person, so for 40 attendees, catering would add $600 to your total.

Your total cost, including the room and catering, would be $800. Please confirm by September 1st to secure your reservation.

Best regards,
Riverside Conference Center Events Team`,
    passage_translation: `[โฆษณา]
ริเวอร์ไซด์ คอนเฟอเรนซ์ เซ็นเตอร์
เปิดจองพื้นที่จัดงานสำหรับปี 2026 แล้ววันนี้!

เลือกได้จาก 3 ห้องดังนี้:
- ห้องโอ๊ค (รองรับได้ถึง 50 ที่นั่ง) - 200 ดอลลาร์/วัน
- ห้องวิลโลว์ ฮอลล์ (รองรับได้ถึง 150 ที่นั่ง) - 450 ดอลลาร์/วัน
- แกรนด์ พาวิลเลียน (รองรับได้ถึง 300 ที่นั่ง) - 800 ดอลลาร์/วัน

การจองทุกครั้งรวมโต๊ะ เก้าอี้ และอุปกรณ์โสตทัศนูปกรณ์พื้นฐาน มีบริการจัดเลี้ยงเพิ่มเติมได้ตามคำขอ โดยมีค่าใช้จ่ายเพิ่มเติม

หากต้องการจองพื้นที่ กรุณาอีเมลมาที่ events@riversideconference.com หรือโทร (555) 019-2837

[อีเมลที่ 1]
ถึง: events@riversideconference.com
จาก: David Chen
เรื่อง: สอบถามการจองห้อง

สวัสดีครับ

ผมต้องการจองห้องสำหรับการอบรมของบริษัทในวันที่ 15 กันยายน คาดว่าจะมีผู้เข้าร่วมประมาณ 40 คน รบกวนแจ้งค่าใช้จ่ายรวมหากเพิ่มบริการจัดเลี้ยงมื้อกลางวันด้วยครับ

ขอบคุณครับ
David Chen
ผู้จัดการฝ่ายปฏิบัติการ บริษัท แฟร์พอร์ต โลจิสติกส์

[อีเมลที่ 2]
ถึง: David Chen
จาก: ริเวอร์ไซด์ คอนเฟอเรนซ์ เซ็นเตอร์
เรื่อง: RE: สอบถามการจองห้อง

เรียน คุณ Chen

ขอบคุณสำหรับการสอบถามค่ะ สำหรับกลุ่ม 40 คน เราขอแนะนำห้องโอ๊ค ค่าเช่าห้องอยู่ที่ 200 ดอลลาร์ต่อวัน ค่าจัดเลี้ยงมื้อกลางวันอยู่ที่ 15 ดอลลาร์ต่อคน ดังนั้นสำหรับ 40 คน ค่าจัดเลี้ยงจะเพิ่มอีก 600 ดอลลาร์

ค่าใช้จ่ายรวมทั้งหมด รวมทั้งค่าห้องและค่าจัดเลี้ยง จะอยู่ที่ 800 ดอลลาร์ กรุณายืนยันภายในวันที่ 1 กันยายนเพื่อสำรองพื้นที่ของท่านค่ะ

ขอแสดงความนับถือ
ทีมงานกิจกรรม ริเวอร์ไซด์ คอนเฟอเรนซ์ เซ็นเตอร์`,
    questions: [
      {
        q_id: "q155",
        question_number: 155,
        question: "What is being advertised in the first text?",
        choices: {
          A: "A hotel chain",
          B: "Event space rentals",
          C: "Catering equipment",
          D: "Office furniture",
        },
        correct_answer: "B",
      },
      {
        q_id: "q156",
        question_number: 156,
        question: "Why did David Chen send his email?",
        choices: {
          A: "To cancel a reservation",
          B: "To complain about a previous event",
          C: "To inquire about booking a room",
          D: "To apply for a job",
        },
        correct_answer: "C",
      },
      {
        q_id: "q157",
        question_number: 157,
        question: "Which room did the Riverside Conference Center recommend for David Chen's event?",
        choices: {
          A: "The Oakroom",
          B: "The Willow Hall",
          C: "The Grand Pavilion",
          D: "None of the rooms",
        },
        correct_answer: "A",
      },
      {
        q_id: "q158",
        question_number: 158,
        question: "What is the total catering cost for David Chen's event?",
        choices: { A: "$200", B: "$450", C: "$600", D: "$800" },
        correct_answer: "C",
      },
      {
        q_id: "q159",
        question_number: 159,
        question: "By when must David Chen confirm his reservation?",
        choices: {
          A: "September 1st",
          B: "September 15th",
          C: "August 15th",
          D: "Not mentioned",
        },
        correct_answer: "A",
      },
    ],
  },
  {
    passage_id: "p7-4",
    part: "7",
    passage_type: "single",
    passage_text: `IMPORTANT NOTICE

Due to scheduled maintenance, the north parking lot will be closed from Monday, August 3rd, through Friday, August 7th. During this period, employees are asked to use the south parking lot or the visitor lot on Elm Street.

Please allow extra time for parking during this week, as available spaces will be limited. We apologize for any inconvenience this may cause.`,
    passage_translation: `ประกาศสำคัญ

เนื่องจากมีการซ่อมบำรุงตามกำหนดการ ลานจอดรถฝั่งเหนือจะปิดให้บริการตั้งแต่วันจันทร์ที่ 3 สิงหาคม ถึงวันศุกร์ที่ 7 สิงหาคม ในช่วงเวลาดังกล่าว ขอให้พนักงานใช้ลานจอดรถฝั่งใต้หรือลานจอดรถสำหรับผู้มาเยือนบนถนนเอล์ม

กรุณาเผื่อเวลาสำหรับการจอดรถเพิ่มเติมในสัปดาห์นี้ เนื่องจากพื้นที่จอดรถที่มีอยู่จะมีจำกัด ขออภัยในความไม่สะดวกที่อาจเกิดขึ้น`,
    questions: [
      {
        q_id: "q160",
        question_number: 160,
        question: "Why will the north parking lot be closed?",
        choices: {
          A: "For a special event",
          B: "For scheduled maintenance",
          C: "Due to a power outage",
          D: "Due to construction of a new building",
        },
        correct_answer: "B",
      },
      {
        q_id: "q161",
        question_number: 161,
        question: "What are employees advised to do during the closure?",
        choices: {
          A: "Work from home",
          B: "Carpool with coworkers",
          C: "Use an alternate parking lot",
          D: "Take public transportation",
        },
        correct_answer: "C",
      },
    ],
  },
  {
    passage_id: "p7-5",
    part: "7",
    passage_type: "single",
    passage_text: `Customer Review: SoundWave Bluetooth Headphones - Rated 4 out of 5 stars

I purchased these headphones two weeks ago and have been very impressed with the sound quality. The battery lasts about 10 hours on a single charge, which is perfect for my daily commute. The only drawback is that the ear cushions feel a bit tight after a few hours of continuous use. Overall, I would recommend this product to anyone looking for an affordable pair of wireless headphones.`,
    passage_translation: `รีวิวจากลูกค้า: หูฟังบลูทูธ SoundWave ให้คะแนน 4 จาก 5 ดาว

ฉันซื้อหูฟังนี้มาสองสัปดาห์แล้วและประทับใจคุณภาพเสียงมาก แบตเตอรี่ใช้งานได้ประมาณ 10 ชั่วโมงต่อการชาร์จหนึ่งครั้ง ซึ่งเหมาะมากสำหรับการเดินทางประจำวันของฉัน ข้อเสียเพียงอย่างเดียวคือเบาะหูรู้สึกแน่นเล็กน้อยหลังใช้งานต่อเนื่องหลายชั่วโมง โดยรวมแล้วฉันแนะนำสินค้านี้สำหรับใครก็ตามที่กำลังมองหาหูฟังไร้สายราคาย่อมเยา`,
    questions: [
      {
        q_id: "q162",
        question_number: 162,
        question: "What does the reviewer like most about the headphones?",
        choices: {
          A: "The price",
          B: "The sound quality",
          C: "The design",
          D: "The customer service",
        },
        correct_answer: "B",
      },
      {
        q_id: "q163",
        question_number: 163,
        question: "What problem does the reviewer mention?",
        choices: {
          A: "The headphones stop working after a few days.",
          B: "The battery does not last long.",
          C: "The ear cushions become uncomfortable over time.",
          D: "The sound quality is poor.",
        },
        correct_answer: "C",
      },
    ],
  },
  {
    passage_id: "p7-6",
    part: "7",
    passage_type: "single",
    passage_text: `Staff Training Schedule - Customer Service Department

9:00 - 10:00 A.M.: Welcome and Introduction
10:00 - 11:30 A.M.: Handling Difficult Customers (Workshop)
11:30 A.M. - 12:30 P.M.: Lunch Break
12:30 - 2:00 P.M.: Phone Etiquette Training
2:00 - 3:00 P.M.: Role-Playing Exercises
3:00 - 3:30 P.M.: Q&A and Closing Remarks

All employees in the Customer Service Department are required to attend. Please bring a notebook and arrive 10 minutes early to check in.`,
    passage_translation: `ตารางอบรมพนักงาน - แผนกบริการลูกค้า

9:00 - 10:00 น.: ต้อนรับและแนะนำ
10:00 - 11:30 น.: การรับมือลูกค้าที่มีปัญหา (เวิร์กช็อป)
11:30 - 12:30 น.: พักรับประทานอาหารกลางวัน
12:30 - 14:00 น.: การอบรมมารยาทการรับโทรศัพท์
14:00 - 15:00 น.: กิจกรรมสวมบทบาท
15:00 - 15:30 น.: ถาม-ตอบ และกล่าวปิดงาน

พนักงานแผนกบริการลูกค้าทุกคนต้องเข้าร่วม กรุณานำสมุดบันทึกมาด้วยและมาถึงก่อนเวลา 10 นาทีเพื่อลงทะเบียน`,
    questions: [
      {
        q_id: "q164",
        question_number: 164,
        question: "What is scheduled immediately after lunch?",
        choices: {
          A: "Role-Playing Exercises",
          B: "Phone Etiquette Training",
          C: "Q&A and Closing Remarks",
          D: "Handling Difficult Customers",
        },
        correct_answer: "B",
      },
      {
        q_id: "q165",
        question_number: 165,
        question: "What are attendees asked to bring?",
        choices: { A: "A laptop", B: "A notebook", C: "Their ID badge", D: "A printed schedule" },
        correct_answer: "B",
      },
      {
        q_id: "q166",
        question_number: 166,
        question: "Who is required to attend this training?",
        choices: {
          A: "All company employees",
          B: "New hires only",
          C: "Customer Service Department employees",
          D: "Department managers only",
        },
        correct_answer: "C",
      },
    ],
  },
  {
    passage_id: "p7-7",
    part: "7",
    passage_type: "single",
    passage_text: `To: customerservice@homegoods.com
From: Linda Park
Subject: Delayed Order #4521

Hello,

I placed an order for a dining table (Order #4521) on July 1st, and the confirmation email stated it would arrive within 7-10 business days. It has now been two weeks, and I have not received any update.

Could you please check the status of my order and let me know when I can expect delivery? Thank you for your help.

Linda Park`,
    passage_translation: `ถึง: customerservice@homegoods.com
จาก: Linda Park
เรื่อง: คำสั่งซื้อล่าช้า #4521

สวัสดีค่ะ

ดิฉันสั่งซื้อโต๊ะรับประทานอาหาร (คำสั่งซื้อ #4521) เมื่อวันที่ 1 กรกฎาคม และอีเมลยืนยันระบุว่าจะจัดส่งภายใน 7-10 วันทำการ ตอนนี้ผ่านมาสองสัปดาห์แล้วแต่ดิฉันยังไม่ได้รับการอัปเดตใดๆ

รบกวนช่วยตรวจสอบสถานะคำสั่งซื้อของดิฉันและแจ้งให้ทราบว่าจะได้รับสินค้าเมื่อใด ขอบคุณค่ะ

Linda Park`,
    questions: [
      {
        q_id: "q167",
        question_number: 167,
        question: "Why did Linda Park write the email?",
        choices: {
          A: "To request a refund",
          B: "To cancel her order",
          C: "To ask about a delayed delivery",
          D: "To change her shipping address",
        },
        correct_answer: "C",
      },
      {
        q_id: "q168",
        question_number: 168,
        question: "How long has it been since Linda placed her order?",
        choices: { A: "7 days", B: "10 days", C: "Two weeks", D: "One month" },
        correct_answer: "C",
      },
    ],
  },
  {
    passage_id: "p7-8",
    part: "7",
    passage_type: "double",
    passage_text: `[Advertisement]
FitZone Gym - New Member Special!

Join FitZone this month and get your first month free! Choose from three membership tiers:
- Basic: $30/month - gym access only
- Standard: $50/month - gym access + group classes
- Premium: $70/month - gym access + group classes + personal training session (1x/month)

All new members receive a free fitness assessment. Offer valid for sign-ups before the end of the month.

[Email]
To: info@fitzonegym.com
From: Marcus Webb
Subject: Membership Question

Hi,

I saw your new member promotion and I'm interested in joining. I mainly want to attend group fitness classes but I'm also curious about personal training. Could you tell me the difference in price between the Standard and Premium plans, and whether the free month applies to the Premium tier as well?

Thanks,
Marcus Webb`,
    passage_translation: `[โฆษณา]
ฟิตโซน ยิม - โปรโมชันสมาชิกใหม่!

สมัครสมาชิกฟิตโซนเดือนนี้ รับเดือนแรกฟรี! เลือกได้จาก 3 แพ็กเกจสมาชิก:
- Basic: 30 ดอลลาร์/เดือน - ใช้บริการฟิตเนสเท่านั้น
- Standard: 50 ดอลลาร์/เดือน - ฟิตเนส + คลาสกลุ่ม
- Premium: 70 ดอลลาร์/เดือน - ฟิตเนส + คลาสกลุ่ม + เทรนเนอร์ส่วนตัว (1 ครั้ง/เดือน)

สมาชิกใหม่ทุกคนได้รับการประเมินสมรรถภาพร่างกายฟรี โปรโมชันนี้ใช้ได้สำหรับผู้สมัครก่อนสิ้นเดือนเท่านั้น

[อีเมล]
ถึง: info@fitzonegym.com
จาก: Marcus Webb
เรื่อง: สอบถามเรื่องสมาชิก

สวัสดีครับ

ผมเห็นโปรโมชันสมาชิกใหม่ของคุณและสนใจจะสมัคร ผมสนใจเข้าคลาสกลุ่มเป็นหลัก แต่ก็อยากรู้เรื่องเทรนเนอร์ส่วนตัวด้วย รบกวนแจ้งความแตกต่างของราคาระหว่างแพ็กเกจ Standard กับ Premium และเดือนฟรีใช้ได้กับแพ็กเกจ Premium ด้วยหรือไม่ครับ

ขอบคุณครับ
Marcus Webb`,
    questions: [
      {
        q_id: "q169",
        question_number: 169,
        question: "What is included in the Standard membership?",
        choices: {
          A: "Gym access only",
          B: "Gym access and group classes",
          C: "Gym access, group classes, and personal training",
          D: "Personal training only",
        },
        correct_answer: "B",
      },
      {
        q_id: "q170",
        question_number: 170,
        question: "Why did Marcus Webb send the email?",
        choices: {
          A: "To cancel his membership",
          B: "To complain about a class",
          C: "To ask about membership pricing",
          D: "To request a refund",
        },
        correct_answer: "C",
      },
      {
        q_id: "q171",
        question_number: 171,
        question: "What is Marcus most interested in, based on his email?",
        choices: {
          A: "Personal training only",
          B: "Group fitness classes",
          C: "Basic membership",
          D: "The gym's location",
        },
        correct_answer: "B",
      },
      {
        q_id: "q172",
        question_number: 172,
        question: "According to the advertisement, what do all new members receive?",
        choices: {
          A: "A free T-shirt",
          B: "A free fitness assessment",
          C: "A discount on protein supplements",
          D: "A free guest pass",
        },
        correct_answer: "B",
      },
      {
        q_id: "q173",
        question_number: 173,
        question: "What is the price difference between the Standard and Premium memberships?",
        choices: { A: "$10", B: "$20", C: "$30", D: "$40" },
        correct_answer: "B",
      },
    ],
  },
  {
    passage_id: "p7-9",
    part: "7",
    passage_type: "triple",
    passage_text: `[Advertisement]
The Garden Bistro - Now Open for Private Events!

Host your next event at The Garden Bistro. We offer three event packages:
- Brunch Package: $25/person - includes brunch buffet and coffee/tea
- Dinner Package: $45/person - includes 3-course dinner and one drink
- Full Day Package: $70/person - includes breakfast, lunch, and dinner

Minimum of 15 guests required for all packages. Contact us at events@gardenbistro.com to check availability.

[Email 1]
To: events@gardenbistro.com
From: Rachel Adams
Subject: Event Inquiry - Retirement Party

Hello,

I am planning a retirement party for a colleague on October 20th and I'm interested in the Dinner Package. We expect about 20 guests. Could you confirm if this date is available, and let me know if you offer any vegetarian options?

Best,
Rachel Adams

[Email 2]
To: Rachel Adams
From: The Garden Bistro
Subject: RE: Event Inquiry - Retirement Party

Dear Ms. Adams,

Thank you for reaching out. October 20th is available for the Dinner Package. We do offer vegetarian options, which can be selected when you finalize your menu two weeks before the event.

For 20 guests, the total cost for the Dinner Package would be $900. A 20% deposit is required to confirm your booking.

We look forward to hosting your event!

Best regards,
The Garden Bistro Events Team`,
    passage_translation: `[โฆษณา]
เดอะ การ์เดน บิสโทร - เปิดให้จัดงานส่วนตัวแล้ว!

จัดงานครั้งต่อไปของคุณที่เดอะ การ์เดน บิสโทร เรามีแพ็กเกจงานเลี้ยง 3 แบบ:
- แพ็กเกจบรันช์: 25 ดอลลาร์/คน - รวมบุฟเฟ่ต์บรันช์และกาแฟ/ชา
- แพ็กเกจดินเนอร์: 45 ดอลลาร์/คน - รวมอาหารเย็น 3 คอร์สและเครื่องดื่ม 1 แก้ว
- แพ็กเกจเต็มวัน: 70 ดอลลาร์/คน - รวมอาหารเช้า กลางวัน และเย็น

ต้องมีแขกอย่างน้อย 15 คนสำหรับทุกแพ็กเกจ ติดต่อเราที่ events@gardenbistro.com เพื่อตรวจสอบวันว่าง

[อีเมล 1]
ถึง: events@gardenbistro.com
จาก: Rachel Adams
เรื่อง: สอบถามการจัดงาน - งานเลี้ยงเกษียณ

สวัสดีค่ะ

ดิฉันกำลังวางแผนจัดงานเลี้ยงเกษียณให้เพื่อนร่วมงานในวันที่ 20 ตุลาคม และสนใจแพ็กเกจดินเนอร์ คาดว่าจะมีแขกประมาณ 20 คน รบกวนยืนยันว่าวันดังกล่าวว่างหรือไม่ และมีตัวเลือกอาหารมังสวิรัติหรือเปล่าคะ

ขอแสดงความนับถือ
Rachel Adams

[อีเมล 2]
ถึง: Rachel Adams
จาก: เดอะ การ์เดน บิสโทร
เรื่อง: RE: สอบถามการจัดงาน - งานเลี้ยงเกษียณ

เรียน คุณ Adams

ขอบคุณที่ติดต่อมาค่ะ วันที่ 20 ตุลาคมว่างสำหรับแพ็กเกจดินเนอร์ เรามีตัวเลือกอาหารมังสวิรัติ ซึ่งสามารถเลือกได้ตอนสรุปเมนูล่วงหน้าสองสัปดาห์ก่อนงาน

สำหรับแขก 20 คน ค่าใช้จ่ายรวมของแพ็กเกจดินเนอร์จะอยู่ที่ 900 ดอลลาร์ ต้องวางมัดจำ 20% เพื่อยืนยันการจอง

เรารอต้อนรับงานของคุณค่ะ!

ขอแสดงความนับถือ
ทีมงานกิจกรรม เดอะ การ์เดน บิสโทร`,
    questions: [
      {
        q_id: "q174",
        question_number: 174,
        question: "What is the purpose of the first text?",
        choices: {
          A: "To announce a new restaurant opening",
          B: "To advertise private event packages",
          C: "To review the restaurant's food",
          D: "To announce a job opening",
        },
        correct_answer: "B",
      },
      {
        q_id: "q175",
        question_number: 175,
        question: "Why did Rachel Adams write to the restaurant?",
        choices: {
          A: "To make a complaint",
          B: "To inquire about hosting an event",
          C: "To cancel a reservation",
          D: "To apply for a position",
        },
        correct_answer: "B",
      },
      {
        q_id: "q176",
        question_number: 176,
        question: "What does Rachel ask about in her email?",
        choices: {
          A: "Parking availability",
          B: "Vegetarian options",
          C: "Live music options",
          D: "Discounts for large groups",
        },
        correct_answer: "B",
      },
      {
        q_id: "q177",
        question_number: 177,
        question: "What is the total cost for Rachel's event?",
        choices: { A: "$500", B: "$700", C: "$900", D: "$1,050" },
        correct_answer: "C",
      },
      {
        q_id: "q178",
        question_number: 178,
        question: "What is required to confirm the booking?",
        choices: {
          A: "Full payment in advance",
          B: "A signed contract only",
          C: "A 20% deposit",
          D: "A minimum of 30 guests",
        },
        correct_answer: "C",
      },
    ],
  },
];
