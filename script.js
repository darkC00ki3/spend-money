// Starting money
let money = 1000000000000;

// Object to track item quantities
let itemsOwned = {};

// Prices for all 20 items
const itemPrices = {
  "Big Mac": 2,
  "iPhone": 1000,
  "Laptop": 2000,
  "Sports Car": 150000,
  "Private Jet": 40000000,
  "Ferrari": 250000,
  "Yacht": 7500000,
  "Cruise Ship": 930000000,
  "NBA Team": 2120000000,
  "Mansion": 15000000,
  "Diamond Ring": 500000,
  "Luxury Watch": 250000,
  "Private Island": 60000000,
  "Helicopter": 3500000,
  "Luxury Jet Ski": 25000,
  "Formula 1 Car": 54000000,
};

// Format numbers with commas and $ sign
function formatMoney(amount) {
  return "$" + amount.toLocaleString();
}

// Update money display
function updateMoney() {
  document.getElementById("money").innerText = formatMoney(money);
}


// Update quantity on page
function updateQuantity(name) {
  let qtyElement = document.getElementById("qty-" + name);
  if (qtyElement) qtyElement.innerText = itemsOwned[name] || 0;
}

// Update receipt dynamically
function updateReceipt() {
  let receipt = document.getElementById("receipt");
  receipt.innerHTML = "";
  let total = 0;

  for (let item in itemsOwned) {
    let qty = itemsOwned[item];
    if (qty > 0) {
      let lineTotal = itemsOwned[item] * itemPrices[item];
      total += lineTotal;

      let li = document.createElement("li");
      li.innerHTML = `<strong>${item}</strong><br>x${qty}<br>${formatMoney(lineTotal)}`;
      receipt.appendChild(li);
    }
  }

  // Add TOTAL at bottom
  let totalLi = document.createElement("li");
  totalLi.innerHTML = `<strong>TOTAL</strong><br>${formatMoney(total)}`;
  totalLi.style.marginTop = "10px";
  totalLi.style.fontSize = "18px";
  receipt.appendChild(totalLi);
}

// Initialize quantities
for (let item in itemPrices) itemsOwned[item] = 0;

// Initial display
updateMoney();
updateReceipt();

// Create popup container dynamically
let popup = document.createElement('div');
popup.id = 'image-popup';
popup.innerHTML = '<img id="popup-img">';
document.body.appendChild(popup);

let popupImg = document.getElementById('popup-img');

// Open image function
function openImage(src) {
    popupImg.src = src;
    popup.style.display = 'block';
}

// Close popup when clicking anywhere outside the image
popup.addEventListener('click', function(e) {
    if (e.target !== popupImg) {  // if clicked outside the image
        popup.style.display = 'none';
    }
});

function updateMoneyAnimated(oldValue, newValue, isBuy = true) {
    const duration = 500; // animation duration in ms
    const startTime = performance.now();
    const moneyEl = document.getElementById("money");

    function animate(time) {
        let progress = (time - startTime) / duration;
        if (progress > 1) progress = 1;

        // Smooth number animation
        const current = Math.floor(oldValue + (newValue - oldValue) * progress);
        moneyEl.innerText = "$" + current.toLocaleString();

        if (progress < 1) {
            requestAnimationFrame(animate);
        } else {
            // Add bump animation
            moneyEl.classList.add("bump");
            setTimeout(() => moneyEl.classList.remove("bump"), 300);

            // Flash color and glow
            if(isBuy){
                moneyEl.style.color = "#2ecc71"; // green
                moneyEl.style.textShadow = "0 0 10px #1faa59, 0 0 25px #27ae60, 0 0 40px #a6f1c0";
            } else {
                moneyEl.style.color = "#e74c3c"; // red
                moneyEl.style.textShadow = "0 0 10px #e74c3c, 0 0 25px #c0392b, 0 0 40px #ff6b6b";
            }

            // Reset to normal green after 400ms
            setTimeout(() => {
                moneyEl.style.color = "#1faa59";
                moneyEl.style.textShadow = "0 0 8px #1faa59, 0 0 15px #27ae60, 0 0 25px #a6f1c0";
            }, 400);
        }
    }

    requestAnimationFrame(animate);
}

function buyItem(name, price) {
    if (!itemsOwned[name]) itemsOwned[name] = 0;
    if (money >= price) {
        const oldMoney = money;
        money -= price;
        itemsOwned[name]++;
        updateMoneyAnimated(oldMoney, money, true); // green flash
        updateQuantity(name);
        updateReceipt();
        spawnCoinAnimation(true);
    } else {
        alert("Not enough money!");
    }
}

function sellItem(name, price) {
    if (itemsOwned[name] > 0) {
        const oldMoney = money;
        money += price;
        itemsOwned[name]--;
        updateMoneyAnimated(oldMoney, money, false); // red flash
        updateQuantity(name);
        updateReceipt();
        spawnCoinAnimation(false);
    } else {
        alert("You don't own this item!");
    }
}

// --- Smooth image popup (already mostly in place) ---
function openImage(src) {
    popupImg.src = src;
    popup.style.display = "block";
    setTimeout(() => popup.classList.add("show"), 10); // trigger fade + zoom
}

popup.addEventListener("click", function(e) {
    if (e.target !== popupImg) {
        popup.classList.remove("show"); 
        setTimeout(() => popup.style.display = "none", 300); // wait for fade
    }
});

// --- Auto-scroll receipt to bottom on update ---
function updateReceipt() {
    let receipt = document.getElementById("receipt");
    receipt.innerHTML = "";
    let total = 0;

    for (let item in itemsOwned) {
        let qty = itemsOwned[item];
        if (qty > 0) {
            let lineTotal = itemsOwned[item] * itemPrices[item];
            total += lineTotal;

            let li = document.createElement("li");
            li.innerHTML = `<span>${item}</span><span>x${qty}</span><span class="price">${formatMoney(lineTotal)}</span>`;
            receipt.appendChild(li);
        }
    }

    let totalLi = document.createElement("li");
    totalLi.innerHTML = `<span>TOTAL</span><span></span><span class="price">${formatMoney(total)}</span>`;
    receipt.appendChild(totalLi);

    receipt.scrollTop = receipt.scrollHeight; // auto scroll to latest
}

// --- Initialize quantities and display ---
for (let item in itemPrices) itemsOwned[item] = 0;
updateMoneyAnimated(0, money); // initial money with animation
updateReceipt();

// ==============================
// Money bump animation on update
// ==============================
function moneyBump() {
    const moneyEl = document.getElementById("money");
    moneyEl.classList.add("bump");
    setTimeout(() => moneyEl.classList.remove("bump"), 200);
}



// ==============================
// Flying coins animation
// ==============================
function spawnCoinAnimation(isBuy = true) {
    const coin = document.createElement("div");
    coin.className = "coin";
    coin.innerText = "💰"; // emoji coin
    coin.style.left = Math.random() * (window.innerWidth - 50) + "px";
    document.body.appendChild(coin);

    // Animate
    coin.animate([
        { transform: "translateY(0) scale(1)", opacity: 1 },
        { transform: `translateY(${isBuy ? -300 : 300}px) scale(1.5)`, opacity: 0 }
    ], {
        duration: 1000,
        easing: "ease-out"
    });

    // Remove after animation
    setTimeout(() => coin.remove(), 1000);
}

// ==============================
// Receipt new item animation
// ==============================
function animateReceiptItem(li) {
    li.style.opacity = 0;
    li.style.transform = "translateX(-20px)";
    setTimeout(() => {
        li.style.transition = "all 0.4s ease";
        li.style.opacity = 1;
        li.style.transform = "translateX(0)";
    }, 50);
}

// Update receipt with animation
function updateReceipt() {
    let receipt = document.getElementById("receipt");
    receipt.innerHTML = "";
    let total = 0;

    for (let item in itemsOwned) {
        let qty = itemsOwned[item];
        if (qty > 0) {
            let lineTotal = itemsOwned[item] * itemPrices[item];
            total += lineTotal;

            let li = document.createElement("li");
            li.innerHTML = `<span>${item}</span><span>x${qty}</span><span class="price">${formatMoney(lineTotal)}</span>`;
            receipt.appendChild(li);
            animateReceiptItem(li);
        }
    }

    let totalLi = document.createElement("li");
    totalLi.innerHTML = `<span><strong>TOTAL</strong></span><span></span><span class="price">${formatMoney(total)}</span>`;
    totalLi.style.marginTop = "10px";
    totalLi.style.fontSize = "18px";
    receipt.appendChild(totalLi);
}

// ==============================
// Animated cursor with sparkles
// ==============================
const cursorTrailCount = 8;
const cursorTrails = [];

for(let i=0;i<cursorTrailCount;i++){
    const dot = document.createElement("div");
    dot.className = "cursor-dot";
    document.body.appendChild(dot);
    cursorTrails.push({el: dot, x:0, y:0});
}

document.addEventListener("mousemove", (e) => {
    cursorTrails[0].x = e.clientX;
    cursorTrails[0].y = e.clientY;
});

function animateCursorTrail(){
    for(let i=1;i<cursorTrailCount;i++){
        cursorTrails[i].x += (cursorTrails[i-1].x - cursorTrails[i].x) * 0.3;
        cursorTrails[i].y += (cursorTrails[i-1].y - cursorTrails[i].y) * 0.3;
        cursorTrails[i].el.style.transform = `translate(${cursorTrails[i].x - 5}px, ${cursorTrails[i].y - 5}px)`;
    }
    requestAnimationFrame(animateCursorTrail);
}

animateCursorTrail();

// JS for click sparkles
document.addEventListener("click", (e) => {
    for (let i = 0; i < 5; i++) {
        const sparkle = document.createElement("div");
        sparkle.className = "click-sparkle";
        sparkle.style.left = e.clientX + (Math.random()*20-10) + "px";
        sparkle.style.top = e.clientY + (Math.random()*20-10) + "px";
        document.body.appendChild(sparkle);
        setTimeout(() => sparkle.remove(), 800);
    }
});

// JS to generate particles
const bgParticlesContainer = document.createElement("div");
bgParticlesContainer.id = "bg-particles";
document.body.appendChild(bgParticlesContainer);

for(let i = 0; i < 50; i++){
    const particle = document.createElement("div");
    particle.className = "bg-particle";
    particle.style.left = Math.random() * window.innerWidth + "px";
    particle.style.animationDuration = (5 + Math.random()*10) + "s";
    particle.style.animationDelay = (Math.random()*5) + "s";
    bgParticlesContainer.appendChild(particle);
}
