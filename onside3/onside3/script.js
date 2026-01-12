 document.addEventListener("DOMContentLoaded", () => {
  const offers = document.querySelector(".offers-items");
  const prev = document.querySelector(".prev");
  const next = document.querySelector(".next");

  let index = 0;

  function slide(to) {
    const total = offers.children.length;
    index = (index + to + total) % total;
    offers.style.transform = `translateX(-${index * 100}%)`;
  }

  next.addEventListener("click", () => slide(1));
  prev.addEventListener("click", () => slide(-1));
  setInterval(() => slide(1), 5000);
});

var menuItems = [
  { name: "LASAL CHEESE", price: "$18.00", description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. At, explicabo.", image: "WhatsApp Image 2026-01-07 at 6.48.09 PM.jpeg" },
  { name: "JUMBO CRAB SHRIMP", price: "$24.00", description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. At, explicabo.", image: "WhatsApp Image 2026-01-07 at 6.48.03 PM.jpeg" },
  { name: "KOKTAIL JUICE", price: "$12.00", description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. At, explicabo.", image: "WhatsApp Image 2026-01-07 at 6.47.52 PM.jpeg" },
  { name: "CAPO STEAK", price: "$60.00", description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. At, explicabo.", image: "WhatsApp Image 2026-01-07 at 6.47.52 PM (1).jpeg" },
  { name: "ORGANIC FRUIT SALAD", price: "$8.00", description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. At, explicabo.", image: "WhatsApp Image 2026-01-07 at 6.48.08 PM.jpeg" },
  { name: "CHEESE PIZZA", price: "$18.00", description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. At, explicabo.", image: "WhatsApp Image 2026-01-07 at 6.47.50 PM.jpeg" },
  { name: "KOFTA MEAT", price: "$40.00", description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. At, explicabo.", image: "WhatsApp Image 2026-01-07 at 6.48.00 PM.jpeg" },
  { name: "SPANISH PIES", price: "$14.00", description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. At, explicabo.", image: "WhatsApp Image 2026-01-07 at 6.47.58 PM.jpeg" },
  { name: "CHEESE TOST", price: "$6.00", description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. At, explicabo.", image: "WhatsApp Image 2026-01-07 at 6.47.54 PM.jpeg" },
  { name: "FRUIT SALAD", price: "$14.00", description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. At, explicabo.", image: "WhatsApp Image 2026-01-07 at 6.48.04 PM.jpeg" },
  { name: "CHICKEN SHAWARMA", price: "$20.00", description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. At, explicabo.", image: "WhatsApp Image 2026-01-07 at 6.48.13 PM.jpeg" },
  { name: "MEGA CHEESE PIZZA", price: "$30.00", description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. At, explicabo.", image: "WhatsApp Image 2026-01-07 at 6.47.56 PM.jpeg" }
];

document.addEventListener("DOMContentLoaded", () => {
  const leftContainer = document.querySelector(".menu-items-left");
  const rightContainer = document.querySelector(".menu-items-right");

  menuItems.forEach((item, i) => {
    const div = document.createElement("div");
    div.classList.add("menu-item");
    div.innerHTML = `
      <img src="${item.image}" alt="${item.name}">
      <div>
        <h3>${item.name} <span>${item.price}</span></h3>
        <p>${item.description}</p>
      </div>
    `;
    if(i < 6) leftContainer.appendChild(div);
    else rightContainer.appendChild(div);
  });
});

var BtnClose = document.getElementById("close");
var nextBtn = document.getElementById("next");
var prevBtn = document.getElementById("prev");
var BoxContainer = document.getElementById("boxContainer");
var boxItem = document.getElementById("boxItem");
var images = document.querySelectorAll(".img-gallery img");

var imagesArr = Array.from(images);
var currentIndex = 0;

function showImage(index) {
  boxItem.style.backgroundImage = "url(" + imagesArr[index].src + ")";
}

imagesArr.forEach((img, index) => {
  img.addEventListener("click", () => {
    BoxContainer.style.display = "flex";
    currentIndex = index;
    showImage(currentIndex);
  });
});

BtnClose.addEventListener("click", () => {
  BoxContainer.style.display = "none";
});

nextBtn.addEventListener("click", () => {
  currentIndex++;
  if(currentIndex >= imagesArr.length) currentIndex = 0;
  showImage(currentIndex);
});

prevBtn.addEventListener("click", () => {
  currentIndex--;
  if(currentIndex < 0) currentIndex = imagesArr.length - 1;
  showImage(currentIndex);
});


BoxContainer.addEventListener("click", (event) => {
  if(event.target === BoxContainer) {
    BoxContainer.style.display = "none";
  }
});



document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();
  var name = document.getElementById("name").value.trim();
  var email = document.getElementById("email").value.trim();
  var subject = document.getElementById("subject").value.trim();
  var message = docum
})
