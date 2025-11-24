const characters = [
    { name: "ฮีโร่ A", img: "🛡️" },
    { name: "นักเวทย์ B", img: "🔮" },
    { name: "อัศวิน C", img: "⚔️" },
    { name: "จอมโจร D", img: "💰" },
    { name: "นางฟ้า E", img: "✨" },
    { name: "ปีศาจ F", img: "😈" },
    { name: "มังกร G", img: "🐉" },
    { name: "ซามูไร H", img: "🥷" },
];

const cardDeckEl = document.getElementById('card-deck');
const drawButton = document.getElementById('draw-button');
const discardPileEl = document.getElementById('discard-pile');
const interactiveBg = document.getElementById('interactive-bg');

let currentDeck = [];
let isCardOpen = false;
let currentlyOpenCard = null;

// ฟังก์ชันสุ่มการ์ด
function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

// ฟังก์ชันทิ้งการ์ด (ดับเบิลคลิก)
function discardCard(cardWrapper) {
    const cardDiv = cardWrapper.querySelector('.card');

    if (!cardDiv.classList.contains('flipped')) {
        alert('กรุณาเปิด (พลิก) การ์ดก่อนทิ้ง!');
        return;
    }

    // 1. ลบคลาสขยายออกก่อนดำเนินการต่อ
    cardWrapper.classList.remove('card-selected'); 
    
    // 2. ลบการ์ดออกจากกองสุ่ม
    cardWrapper.remove();

    // 3. ปิดการ์ด (สำหรับกองทิ้ง)
    cardDiv.classList.remove('flipped'); 

    // 4. ย้ายการ์ดไปยังกองทิ้ง (พร้อมลบ Listener)
    const cardToDiscard = cardWrapper.cloneNode(true);
    cardToDiscard.replaceWith(cardToDiscard.cloneNode(true)); 
    discardPileEl.appendChild(cardToDiscard.cloneNode(true));

    alert(`ทิ้งการ์ด: ${cardWrapper.dataset.name} (สถานะ: ปิด) เรียบร้อย!`);

    // 5. รีเซ็ตสถานะ
    isCardOpen = false;
    currentlyOpenCard = null;
}

// ฟังก์ชันสร้างองค์ประกอบการ์ด HTML
function createCardElement(character, index) {
    const cardWrapper = document.createElement('div');
    cardWrapper.classList.add('card-wrapper');
    cardWrapper.dataset.index = index;
    cardWrapper.dataset.name = character.name;

    const card = document.createElement('div');
    card.classList.add('card');
    card.addEventListener('click', () => handleCardClick(cardWrapper)); 

    const cardFront = document.createElement('div');
    cardFront.classList.add('card-face', 'card-front');
    cardFront.innerHTML = `
        <span style="font-size: 40px;">${character.img}</span>
        <span>${character.name}</span>
    `;

    const cardBack = document.createElement('div');
    cardBack.classList.add('card-face', 'card-back');
    cardBack.textContent = 'การ์ด';
    
    // เพิ่มข้อความบทบาท
    const roleText = document.createElement('div');
    roleText.classList.add('role-text');
    roleText.textContent = `บทบาท: ${character.name}`;
    cardWrapper.appendChild(roleText);


    card.appendChild(cardFront);
    card.appendChild(cardBack);
    cardWrapper.appendChild(card);
    
    cardWrapper.addEventListener('dblclick', (event) => discardCard(event.currentTarget));

    return cardWrapper;
}

// **ฟังก์ชันจัดการการคลิก (Smooth Transition)**
function handleCardClick(cardWrapper) {
    const card = cardWrapper.querySelector('.card');

    // 1. หากการ์ดถูกเปิดอยู่แล้ว ให้ลบคลาสขยายออก (ย่อการ์ดกลับ)
    if (card.classList.contains('flipped')) {
        cardWrapper.classList.remove('card-selected');
        return;
    }

    // 2. หากมีการ์ดอื่นเปิดอยู่แล้ว ห้ามเปิดใบใหม่
    if (isCardOpen && currentlyOpenCard !== cardWrapper) {
        alert('กรุณาทิ้งการ์ดที่เปิดอยู่ก่อนเปิดใบอื่น');
        return;
    }
    
    // 3. ตั้งค่าสถานะและเพิ่มคลาสขยายทันที
    isCardOpen = true;
    currentlyOpenCard = cardWrapper;
    // ใส่คลาสขยายก่อนพลิกเพื่อให้ CSS Transition ทำงานพร้อมกัน
    cardWrapper.classList.add('card-selected'); 
    
    // 4. พลิกการ์ด (หน่วงเวลาเล็กน้อยเพื่อให้เบราว์เซอร์รับรู้การเปลี่ยนคลาสขยายก่อน)
    setTimeout(() => {
         card.classList.add('flipped');
    }, 10);
   
}


// ฟังก์ชันเริ่มต้น/จัดเรียงสำรับการ์ดใหม่
function initializeDeck() {
    cardDeckEl.innerHTML = '';
    discardPileEl.innerHTML = ''; 
    
    isCardOpen = false;
    currentlyOpenCard = null;
    
    currentDeck = [...characters];
    shuffle(currentDeck);

    currentDeck.forEach((char, index) => {
        const cardEl = createCardElement(char, index);
        cardDeckEl.appendChild(cardEl);
    });
}

// ฟังก์ชันสำหรับพื้นหลังลูกเล่น
function handleMouseMove(event) {
    const mouseX = event.clientX / window.innerWidth * 100;
    const mouseY = event.clientY / window.innerHeight * 100;
    interactiveBg.style.setProperty('--mouse-x', `${mouseX}%`);
    interactiveBg.style.setProperty('--mouse-y', `${mouseY}%`);
}

// Event Listeners
drawButton.addEventListener('click', initializeDeck);
document.addEventListener('mousemove', handleMouseMove);

// เริ่มต้นเกมเมื่อโหลดหน้า
window.onload = initializeDeck;
