const boxes = document.querySelectorAll('.box');
const refreshBtn = document.getElementById('refreshBtn');
const selectedTextEl = document.getElementById('selectedText');
const popupText = document.getElementById('popupText');

const messages = [
  'หัวหน้าสนับสนุนส่งเสริมให้ไปอบรม เพิ่มทักษะ',
  'การนำระบบ Thai Touch มาใช้งาน HR',
  'การใช้ MS 365 มาช่วยในการทำงาน',
  'ทำตาม KPI องค์กร',
  'เจอสิ่งแปลกปลอมวางอยู่ เเจ้งเจ้าหน้าที่ให้ทราบ',
  'จัดกิจกรรมแลกเปลี่ยนความรู้ระหว่างกลุ่มงานเช่น Lunch&Learn Internal Workshop',
  'ความเท่าเทียมในเรื่อง ศาสนา',
  'ดำเนินทำงานงานที่สามาารถตรวจสอบกระบวนการได้',
  'บริษัทของเรามีการปฏิบัติต่อพนักงาน LGBTQ อย่างเท่าเทียมกัน',
  'เสนอไอเดียใหม่ๆ', 
  'นำเทคโนโลยีเข้ามาใช้ในการทำงานเพื่อให้ทันสมัยและอยู่ในขอบเขตของบริษัท',
  'ปรับเปลี่ยนการทำงานตามการเปลี่ยนแปลงของฝ่ายบริหาร',
  'การแสดงความคิดเห็นในที่ประชุมเมื่อคุณรู้สึกว่าอาจเกิดปัญหา',
  'แอร์โฮสเตสยิ้มแย้ม ช่วยแก้ไขโดยไม่ทำให้ผู้โดยสารรู้สึกไม่สบายใจ',
  'Aircraft Engineer ตรวจสอบเครื่องบินก่อนใช้งาน', 
  'พบสัมภาระที่ดูไม่ปลอดภัย แจ้งเจ้าหน้าที่ความปลอดภัยโดยไม่ปล่อยผ่าน',
  'ทำงานผิดพลาดแล้วกล้ายอมรับ ไม่ปกปิด หรือโยนความผิดให้ผู้อื่น',
  'เมื่อเห็นความผิดในองค์กร กล้ารายงานแม้อาจทำให้ตัวเองเดือดร้อน',
  'ติดตามเวลาการบินและแจ้งเตือนลูกค้า แจ้งเตือนผู้โดยสารล่วงหน้าอย่างสุภาพ',
  'คุณเป็นฝ่ายขายและพบว่าลูกค้ารายหนึ่งโอนเงินเข้าบริษัทจำนวนเงินเกินจึงติดต่อโอนคืน',
  'คอยใส่ใจและบริการลูกค้าด้วยความมุ่งมั่นสร้างความประทับใจ ',
  'เรียนออนไลน์เพิ่มทักษะ หรือศึกษาวิธีใช้เครื่องมือใหม่ๆ ที่ช่วยให้งานมีประสิทธิภาพขึ้น',
  'ปฏิบัติตามกฏระเบียบการบินอย่างเคร่งครัด',
  'ใส่หมวกนิรภัย หน้ากาก ถุงมือ หรืออุปกรณ์ป้องกันอื่นๆ ทุกครั้งที่ทำงานในพื้นที่เสี่ยง',
  'การศึกษาพฤติกรรมการบริโภคของลูกค้า เพื่อวางแผนกลยุทธ์การขายตั๋วเครื่องบิน',
  'พูดคุยถึงปัญหากับลูกค้า เพื่อแก้ไขปัญหาให้ลูกด้วยการวิเคราะห์ตามความเป็นจริง',
  'หาแนวคิดใหม่ๆ พัฒนาเว็บไซต์จองตั๋วออนไลน์ เพื่อให้ลูกค้าจองตั๋วง่ายขึ้น',
  'ลดการปล่อยก๊าซคาร์บอน เพื่อแสดงถึงความรับผิดชอบต่อสิ่งแวดล้อม',
  'พนักงานชื่นชมกันและกัน และให้ฟีดแบคการทำงานอย่างให้เกียรติกัน',
  'หัวหน้าทีมส่งลูกทีมเสริมพัฒนาทักษะการทำงาน',
  'ฝ่ายกลยุทธ์การขาย และฝ่ายตั๋วร่วมกันคิดกิจกรรมและบริการเพื่อดึงดูดลูกค้า',
  'พนักงานส่งต่อข่าวสารการอัพเดตการใช้งานระบบ THAI TOUCH ให้แก่พนักงานคนอื่น',
  'พนักงานแนะนำผู้โดยสารสะสมแต้มกิจกรรมไมล์ผ่านระบบดิจิทัลในแอปพลิเคชันบนโทรศัพท์',
  'เสนอการใช้เครื่องมือดิจิทัลใหม่',
  'พนักงานสามารถใช้สิทธิบัตรโดยสารให้กับคู่สมรสเป็นเพศเดียวกันได้',
  'อะไรในบริษัทฯ ที่แสดงถึงการส่งเสริม ความหลากหลาย ความเสมอภาค (DEI&B)',
'เปิดโอกาสรับพนักงานที่ความบกพร่องของร่างกาย',
'เปิดรับนักบินหญิง',
];

let openedMessages = new Array(boxes.length).fill(null);
let unusedMessages = [...messages];

function initBoxes() {
  boxes.forEach((box, index) => {
    box.textContent = (index + 1).toString();
    box.classList.add('hidden');
    box.classList.remove('selected');
  });
  openedMessages.fill(null);
  unusedMessages = [...messages];
  selectedTextEl.textContent = 'ยังไม่เลือก';

  popupText.classList.remove('show');
  popupText.textContent = '';
}


function getRandomUnusedMessage() {
  if (unusedMessages.length === 0) return null;
  const idx = Math.floor(Math.random() * unusedMessages.length);
  return unusedMessages.splice(idx, 1)[0];
}

function selectBox(index) {
  boxes.forEach((b, i) => b.classList.toggle('selected', i === index));
  if (openedMessages[index] !== null) {
    selectedTextEl.textContent = openedMessages[index];
  } else {
    selectedTextEl.textContent = 'ยังไม่เลือก';
  }
}

function showPopupText(message) {
  popupText.textContent = message;
  popupText.classList.add('show');
}


boxes.forEach((box, idx) => {
  box.addEventListener('click', () => {
    // ซ่อนข้อความเก่า
    popupText.classList.remove('show');

    if (openedMessages[idx] !== null) {
      selectBox(idx);
      showPopupText(openedMessages[idx]);
      return;
    }
    const msg = getRandomUnusedMessage();
    if (msg !== null) {
      openedMessages[idx] = msg;
      box.textContent = msg;
      box.classList.remove('hidden');
      selectBox(idx);
      showPopupText(msg);
    } else {
      alert('เปิดครบทุกกล่องแล้ว!');
    }
  });
});


refreshBtn.addEventListener('click', () => {
  initBoxes();
});

initBoxes();