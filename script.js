// Data Layer
const products = [
    { id: 1, name: "Razer DeathAdder V3", price: "Rs. 9,500", cat: "gaming", img: "https://www.pngarts.com/files/4/Wireless-Gaming-Mouse-PNG-Free-Download.png" },
    { id: 2, name: "Olympic Barbell Set", price: "Rs. 28,000", cat: "fitness", img: "https://purepng.com/public/uploads/large/purepng.com-dumbbelldumbbell-exercise-equipment-gym-weight-dumbbell-set-1701528189569u63ay.png" },
    { id: 3, name: "Nike Air Zoom Pegasus", price: "Rs. 14,500", cat: "sports", img: "https://pngimg.com/uploads/running_shoes/running_shoes_PNG5823.png" },
    { id: 4, name: "Logitech G Pro Keyboard", price: "Rs. 16,000", cat: "gaming", img: "https://www.pngarts.com/files/3/Gaming-Keyboard-PNG-High-Quality-Image.png" },
    { id: 5, name: "Power Rack Commercial", price: "Rs. 45,000", cat: "fitness", img: "https://www.pngkey.com/png/full/229-2292728_bench-press-png-image-weight-bench-no-background.png" },
    { id: 6, name: "Wilson Evolution Ball", price: "Rs. 7,800", cat: "sports", img: "https://pngimg.com/uploads/basketball/basketball_PNG1103.png" }
];

const grid = document.getElementById('productGrid');
const searchInput = document.getElementById('searchInput');
const tabs = document.querySelectorAll('.tab');
const cartCountEl = document.getElementById('cartCount');

let cartCount = 0;

// Render Interface
function render(data) {
    grid.innerHTML = data.map(p => `
        <div class="card" onmousemove="tilt(event, this)" onmouseleave="reset(this)">
            <img src="${p.img}" alt="${p.name}">
            <h3>${p.name}</h3>
            <span class="price">${p.price}</span>
            <button class="add-btn" onclick="updateCart()">Add to Cart</button>
        </div>
    `).join('');
}

// 3D Motion
function tilt(e, el) {
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rx = ((y - rect.height / 2) / rect.height) * -25;
    const ry = ((x - rect.width / 2) / rect.width) * 25;
    el.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
}

function reset(el) {
    el.style.transform = `rotateX(0deg) rotateY(0deg)`;
}

// Global Search
searchInput.addEventListener('input', (e) => {
    const term = e.target.value.toLowerCase();
    const filtered = products.filter(p => p.name.toLowerCase().includes(term));
    render(filtered);
});

// Tab Filtering
tabs.forEach(tab => {
    tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        const filter = tab.dataset.filter;
        const filtered = filter === 'all' ? products : products.filter(p => p.cat === filter);
        render(filtered);
    });
});

// Cart Function
function updateCart() {
    cartCount++;
    cartCountEl.innerText = cartCount;
}

// Init
render(products);