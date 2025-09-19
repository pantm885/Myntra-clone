document.addEventListener("DOMContentLoaded", onLoad);
const items = [
  {
    id: "001",
    image: "images/1.jpg",
    company: "Carlton London",
    item_name: "Rhodium-Plated CZ Floral Studs",
    original_price: 1045,
    current_price: 606,
    discount_percentage: 42,
    return_period: 14,
    delivery_date: "10 Oct 2023",
    rating: {
      stars: 4.5,
      count: 1400,
    },
  },
  {
    id: "002",
    image: "images/2.jpg",
    company: "CUKOO",
    item_name: "Women Padded Halter Neck ...",
    original_price: 2599,
    current_price: 1507,
    discount_percentage: 42,
    return_period: 14,
    delivery_date: "10 Oct 2023",
    rating: {
      stars: 4.3,
      count: 24,
    },
  },
  {
    id: "003",
    image: "images/3.jpg",
    company: "NUEVOSDAMAS",
    item_name: "Women Red & White Printed A-...",
    original_price: 1599,
    current_price: 495,
    discount_percentage: 69,
    return_period: 14,
    delivery_date: "10 Oct 2023",
    rating: {
      stars: 4.1,
      count: 249,
    },
  },
  {
    id: "004",
    image: "images/4.jpg",
    company: "ADIDAS",
    item_name: "Indian Cricket ODI Jersey",
    original_price: 999,
    current_price: 999,
    discount_percentage: 0,
    return_period: 14,
    delivery_date: "10 Oct 2023",
    rating: {
      stars: 5.0,
      count: 10,
    },
  },
  {
    id: "005",
    image: "images/5.jpg",
    company: "Roadster",
    item_name: "Pure Cotton T-shirt",
    original_price: 1399,
    current_price: 489,
    discount_percentage: 65,
    return_period: 14,
    delivery_date: "10 Oct 2023",
    rating: {
      stars: 4.2,
      count: 3500,
    },
  },
  {
    id: "006",
    image: "images/6.jpg",
    company: "Nike",
    item_name: "Men ReactX Running Shoes",
    original_price: 14995,
    current_price: 14995,
    discount_percentage: 0,
    return_period: 14,
    delivery_date: "10 Oct 2023",
    rating: {
      stars: 0.0,
      count: 0,
    },
  },
  {
    id: "007",
    image: "images/7.jpg",
    company: "The Indian Garage Co",
    item_name: "Men Slim Fit Regular Shorts",
    original_price: 1599,
    current_price: 639,
    discount_percentage: 60,
    rating: {
      stars: 4.2,
      count: 388,
    },
  },
  {
    id: "008",
    image: "images/8.jpg",
    company: "Nivea",
    item_name: "Men Fresh Deodrant 150ml",
    original_price: 285,
    current_price: 142,
    discount_percentage: 50,
    return_period: 14,
    delivery_date: "10 Oct 2023",
    rating: {
      stars: 4.2,
      count: 5200,
    },
  },
];

// home page items

function displayItemsOnHomePage() {
  let itemContainer = document.querySelector("#itemContainer");
  if (!itemContainer) return;
  items.forEach((item) => {
    itemContainer.innerHTML += `
  <div class="sm:w-[300px] md:w-[260px]">
  <img src="${item.image}" alt="" />
              <p class="font-[800] text-[12px]">${item.rating.stars}⭐|${item.rating.count}</p>
              <p class="mt-4 font-bold text-[16px]">${item.company}</p>
              <p class="text-gray-500 text-[14px] font-medium">
                ${item.item_name}
              </p>
              <div class="flex space-x-2 font-bold text-[14px] mt-2">
                <span>Rs ${item.current_price}</span>
                <span class="line-through text-gray-400 text-[12px]"
                  >Rs ${item.original_price}</span
                >
                <span class="text-orange-300 text-[12px]">(${item.discount_percentage}% OFF)</span>
              </div>
              <button onclick="addToBag(${item.id})"
                class="bg-green-300 mt-1 font-semibold text-[18px] py-1 w-full rounded-xl"
              >
                Add to Bag
              </button>
              </div>
 `;
  });
}

// add items in bag

let bagItems = [];
function addToBag(itemId) {
  let bagBtn = document.querySelector("#bagBtn");
  bagItems.push(itemId);
  localStorage.setItem("bagItems", JSON.stringify(bagItems));
  displayBagIcon();
}
function displayBagIcon() {
  let bagBtn = document.querySelector("#bagBtn");

  if (bagItems.length === 0) {
    bagBtn.classList.add("hidden");
  } else {
    bagBtn.innerText = bagItems.length;
    bagBtn.classList.remove("hidden");
  }
}

// second page items generation

const CONVENIENCE_FEES = 99;
let bagItemObjects;

function onLoad() {
  let storedItems = localStorage.getItem("bagItems");
  if (storedItems) {
    bagItems = JSON.parse(storedItems);
  }
  displayItemsOnHomePage();
  loadBagItemObjects();
  displayBagItems();
  displayBagSummary();
  displayBagIcon();
}

function displayBagSummary() {
  let bagSummaryElement = document.querySelector(".bag-summary");
  if (!bagSummaryElement) return;

  let totalItem = bagItemObjects.length;
  let totalMRP = 0;
  let totalDiscount = 0;

  bagItemObjects.forEach((bagItem) => {
    totalMRP += bagItem.original_price;
    totalDiscount += bagItem.original_price - bagItem.current_price;
  });

  let finalPayment = totalMRP - totalDiscount + CONVENIENCE_FEES;

  bagSummaryElement.innerHTML = `
    <div class="space-y-2 w-full">
              <p class="text-gray-700 font-medium py-3">
                PRICE DETAILS (${totalItem} Items)
              </p>
              <div class="flex justify-between">
                <div class="space-y-2">
                  <p>Total MRP</p>
                  <p>Discount on MRP</p>
                  <p>Convenience Fee</p>
                </div>
                <div class="space-y-2">
                  <p>₹${totalMRP}</p>
                  <p>-₹${totalDiscount}</p>
                  <p class="float-right">₹99</p>
                </div>
              </div>
              <div class="border-t-3 border-gray-500"></div>
              <div class="flex justify-between font-bold text-[15px] mt-3">
                <p>Total Amount</p>
                <p>₹${finalPayment}</p>
              </div>
              <div>
                <button
                  class="mt-3 w-full py-3 font-bold text-white bg-red-400"
                >
                  PLACE ORDER
                </button>
              </div>
            </div>
  `;
}

function loadBagItemObjects() {
  bagItemObjects = bagItems.map((itemId) => {
    for (let i = 0; i < items.length; i++) {
      if (itemId == items[i].id) {
        return items[i];
      }
    }
  });
}

function displayBagItems() {
  let containerElement = document.querySelector(".bag-items-container");
  if (!containerElement) return;
  let innerHTML = "";
  bagItemObjects.forEach((bagItem) => {
    innerHTML += generateItemHTML(bagItem);
  });
  containerElement.innerHTML = innerHTML;
}

function removeFromBag(itemId) {
  bagItems = bagItems.filter((bagItemId) => bagItemId != itemId);
  localStorage.setItem("bagItems", JSON.stringify(bagItems));
  loadBagItemObjects();
  displayBagItems();
  displayBagIcon();
  displayBagSummary();
}

function generateItemHTML(item) {
  return `<div
              class="rounded mt-10  p-3 space-x-3 flex-1 flex flex-wrap min-w-[260px] max-w-[735px] border border-gray-200 shadow-md text-[14px] relative sm:max-h-[175px]"
            >
              <div class="w-full flex justify-center sm:max-w-[111px]">
                <img src="../${item.image}" alt="image" />
              </div>
              <div class="flex-1 w-full text-xl text-center sm:text-start text-gray-600 sm:text-[14px] sm:max-w-[598px] ">
                <p>${item.company}</p>
                <p>${item.item_name}</p>
                <p>Rs ${item.current_price} >Rs ${item.original_price} (${item.discount_percentage}% OFF)</p>
                <p class="mt-[8px] mb-[4px]">
                  <span class="font-bold">${item.return_period} days</span
                  ><span> return available</span>
                </p>
                <p>
                  <span>Delivery by </span
                  ><span class="text-green-600">${item.delivery_date}</span>
                </p>
              </div>
              <div  onclick="removeFromBag(${item.id})" class="absolute right-3 text-2xl">X</div>
          </div>
          <div class="hidden sm:block border-r-2 border-gray-200"></div>`;
}
