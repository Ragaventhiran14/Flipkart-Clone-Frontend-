let image =document.querySelector(".slider-image");
let translate = 0;

setInterval(()=>{
    if(translate >= 0 && translate < 400){
        translate += 100
    }
    else{
        translate = 0
    }
    image.style.transition="1s";
    image.style.transform = `translateX(${-translate}%)`;

},3000)

function right(){
    if(translate < 400){
        translate += 100
        image.style.transition ="1s";
        image.style.transform = `translateX(${-translate}%)`;

    }
}

function left(){
    if(translate > 0){
        translate -= 100
        image.style.transition ="1s";
        // image.style.transform = 'translateX(${-translate}%)'
        image.style.transform = `translateX(${-translate}%)`;

    }
}


// ===================>Best deals on smartphones<============================================================//
//array of object
const smartphones = [
  { imgurl: "https://rukminim2.flixcart.com/image/120/120/xif0q/mobile/h/q/k/-original-imahfw4vamrf5xhf.jpeg?q=80", brand: "OPPO K13x 5G", price: "9,499*" },
  { imgurl: "https://rukminim2.flixcart.com/image/120/120/xif0q/mobile/y/w/k/-original-imahfvpcn3j8qwzk.jpeg?q=80", brand: "Moto Edge 60 pro 5G", price: "24,999*" },
  { imgurl: "https://rukminim2.flixcart.com/image/120/120/xif0q/mobile/r/4/p/-original-imahf47e6gzt3ggw.jpeg?q=80", brand: "realme p4 5G", price: "14,999*" },
  { imgurl: "https://rukminim2.flixcart.com/image/120/120/xif0q/mobile/f/k/e/-original-imahbfd4zqn9zazz.jpeg?q=80", brand: "OPPO K13 5G", price: "14,999*" },
  { imgurl: "https://rukminim2.flixcart.com/image/120/120/xif0q/mobile/l/x/1/-original-imahdv5ttyhhyhg9.jpeg?q=80", brand: "MotoG96 5G", price: "14,999*" },
  { imgurl: "https://rukminim2.flixcart.com/image/120/120/xif0q/mobile/j/n/1/-original-imah9gtmya9qhqse.jpeg?q=80", brand: "Realme p3x 5G", price: "10,999*" },
  { imgurl: "https://rukminim2.flixcart.com/image/120/120/xif0q/mobile/o/j/d/-original-imahgy25zuwqzzye.jpeg?q=80", brand: "Samsung Galaxy A3...", price: "17,999*" },
  { imgurl: "https://rukminim2.flixcart.com/image/120/120/xif0q/mobile/q/b/o/-original-imahfghxxmadhjm4.jpeg?q=80", brand: "realme p4 Pro 5G", price: "21,499*" },
];

const slider = document.getElementById("smartphone-slider");
const leftBtn = document.getElementById("left-btn");
const rightBtn = document.getElementById("right-btn");

// Render smartphone cards
smartphones.forEach(phone => {
  const div = document.createElement("div");
  div.classList.add("smartphone");
  div.innerHTML = `
    <div class="productimage-container">
      <img src="${phone.imgurl}" alt="${phone.brand}">
    </div>
    <div class="text">
      <p class="mobile-brand">${phone.brand}</p>
      <h3 class="mobile-price">From ₹${phone.price}</h3>
    </div>
  `;
  slider.appendChild(div);
});

// Calculate card width including gap
let cardWidth = slider.querySelector(".smartphone").offsetWidth + 15;

window.addEventListener("resize", () => {
  cardWidth = slider.querySelector(".smartphone").offsetWidth + 15;
});

// Determine scroll count based on screen width
function getScrollCount() {
  const width = window.innerWidth;
  if (width > 1024) return 5;  // Desktop: scroll 5 cards
  return 1;                    // Tablet/mobile: scroll 1 card
}

// Scroll right
rightBtn.addEventListener("click", () => {
  slider.scrollBy({ left: cardWidth * getScrollCount(), behavior: 'smooth' });
});

// Scroll left
leftBtn.addEventListener("click", () => {
  slider.scrollBy({ left: -cardWidth * getScrollCount(), behavior: 'smooth' });
});

// Auto-hide buttons at ends
function updateButtons() {
  leftBtn.classList.toggle('hidden', slider.scrollLeft <= 0);
  rightBtn.classList.toggle('hidden', slider.scrollLeft + slider.offsetWidth >= slider.scrollWidth - 1);
}

slider.addEventListener('scroll', updateButtons);
updateButtons();

  
// ====================================================

 document.addEventListener("DOMContentLoaded", function () {
  const slider = document.querySelector('.slider-wrapper');
  const leftBtn = document.querySelector('.slider-btn.left');
  const rightBtn = document.querySelector('.slider-btn.right');

  if (!slider || !leftBtn || !rightBtn) {
    console.warn("Slider elements not found.");
    return;
  }

  // Initially hide the left button
  leftBtn.style.display = 'none';

  // Scroll right
  rightBtn.addEventListener('click', () => {
    slider.scrollBy({ left: 300, behavior: 'smooth' });

    // Show left button, hide right button after scroll
    rightBtn.style.display = 'none';
    leftBtn.style.display = 'flex';
  });

  // Scroll left
  leftBtn.addEventListener('click', () => {
    slider.scrollBy({ left: -300, behavior: 'smooth' });

    // Show right button again, hide left
    leftBtn.style.display = 'none';
    rightBtn.style.display = 'flex';
  });
});

// @@@@@@@@@@@@--------Feature Brands--------@@@@@@@@@@


document.addEventListener("DOMContentLoaded", () => {
  const scrollContainer = document.getElementById('brand-scroll');
  const scrollAmount = 900; // How much to scroll

  document.querySelector('.left-btn').addEventListener('click', () => {
    scrollContainer.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
  });

  document.querySelector('.right-btn').addEventListener('click', () => {
    scrollContainer.scrollBy({ left: scrollAmount, behavior: 'smooth' });
  });
});

// **************************price drop on electronics*********************8

 document.addEventListener("DOMContentLoaded", function () {
  const slider = document.querySelector('.slider-wrapper-1');
  const leftBtn = document.querySelector('.slider-btn.left-1');
  const rightBtn = document.querySelector('.slider-btn.right-1');

  if (!slider || !leftBtn || !rightBtn) {
    console.warn("Slider elements not found.");
    return;
  }

  // Initially hide the left button
  leftBtn.style.display = 'none';

  // Scroll right
  rightBtn.addEventListener('click', () => {
    slider.scrollBy({ left: 300, behavior: 'smooth' });

    // Show left button, hide right button after scroll
    rightBtn.style.display = 'none';
    leftBtn.style.display = 'flex';
  });

  // Scroll left
  leftBtn.addEventListener('click', () => {
    slider.scrollBy({ left: -300, behavior: 'smooth' });

    // Show right button again, hide left
    leftBtn.style.display = 'none';
    rightBtn.style.display = 'flex';
  });
});







// Hamburger toggle (mobile menu)
const hamburger = document.querySelector('.hamburger');
const mobileMenu = document.getElementById('mobileMenu');
hamburger.addEventListener('click', () => {
  mobileMenu.classList.toggle('active');
});

// Flatten "More" items into mobile menu directly
// Remove the submenu logic, just keep all items in mobile menu
// The 'More' item now simply expands/collapses its content directly in mobile menu
const moreToggle = document.querySelector('.more-toggle');
moreToggle.addEventListener('click', () => {
  // Toggle visibility of its following items
  const moreItems = moreToggle.nextElementSibling;
  moreItems.classList.toggle('active');
  moreToggle.classList.toggle('open'); // rotate arrow
});

// Mobile login dropdown
const login = document.querySelector('.login');
const loginMenu = document.querySelector('.login_menu');

login.addEventListener('click', () => {
  // Only allow dropdown on mobile/tablet
  if (window.innerWidth <= 768) {
    loginMenu.classList.toggle('active');
  }
});

// Close mobile dropdowns if clicked outside
document.addEventListener('click', (e) => {
  if (!mobileMenu.contains(e.target) && !hamburger.contains(e.target)) {
    mobileMenu.classList.remove('active');
  }
  if (!login.contains(e.target)) {
    loginMenu.classList.remove('active');
  }
});

// Optional: update on window resize to hide dropdowns on desktop
window.addEventListener('resize', () => {
  if (window.innerWidth > 768) {
    mobileMenu.classList.remove('active');
    loginMenu.classList.remove('active');
  }
});





// const loginBtn = document.querySelector('.login-btn');
// const loginMenu = document.querySelector('.login_menu');

// loginBtn.addEventListener('click', () => {
//     loginMenu.classList.toggle('active');
// });

// =======================================================recent search ==============================================================================
