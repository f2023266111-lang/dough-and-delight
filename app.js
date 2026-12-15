// Frontend-only demonstration data. Replace with Supabase calls in the backend phase.
const products = [
  {id:1,name:"Chocolate Celebration Cake",category:"Cakes",price:2500,tag:"Bestseller",description:"Rich chocolate layers with silky ganache.",image:"https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&q=80"},
  {id:2,name:"Strawberry Dream Cupcakes",category:"Cupcakes",price:1200,tag:"Customer favourite",description:"Soft vanilla sponge with strawberry frosting.",image:"https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=800&q=80"},
  {id:3,name:"Classic Chocolate Cookies",category:"Cookies",price:800,tag:"Freshly baked",description:"Golden cookies with generous chocolate chips.",image:"https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=800&q=80"},
  {id:4,name:"Vanilla Floral Cake",category:"Cakes",price:3000,tag:"Celebration pick",description:"Light vanilla cake finished with delicate details.",image:"https://images.unsplash.com/photo-1535141192574-5d4897c12636?w=800&q=80"},
  {id:5,name:"Creamy Fruit Pastry",category:"Pastries",price:450,tag:"A little treat",description:"Flaky pastry, cream and seasonal fruit.",image:"https://images.unsplash.com/photo-1488477181946-6428a0291777?w=800&q=80"},
  {id:6,name:"Vanilla Sprinkle Cupcakes",category:"Cupcakes",price:1000,tag:"Party favourite",description:"A soft, sweet bite topped with buttercream.",image:"https://images.unsplash.com/photo-1519869325930-281384150729?w=800&q=80"}
];

const STORAGE_KEY = "doughDelightDemoRecords";
const grid = document.getElementById("productGrid");
let activeCategory = "All";

function getRecords() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]"); }
  catch { return []; }
}
function saveRecord(record) {
  const records = getRecords();
  records.push(record);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
}
function makeCode() {
  return "DD-" + Math.random().toString(36).slice(2,8).toUpperCase();
}
function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 3200);
}
function renderProducts() {
  const search = document.getElementById("searchInput").value.trim().toLowerCase();
  const visible = products.filter(p =>
    (activeCategory === "All" || p.category === activeCategory) &&
    (p.name.toLowerCase().includes(search) || p.description.toLowerCase().includes(search))
  );
  grid.innerHTML = "";
  if (!visible.length) {
    grid.innerHTML = '<p class="empty-state">No treats found. Try another search or category.</p>';
    return;
  }
  visible.forEach(product => {
    const card = document.createElement("article");
    card.className = "product-card";
    card.innerHTML = `
      <div class="product-image"><img src="${product.image}" alt="${product.name}" loading="lazy"><span class="product-tag">${product.tag}</span></div>
      <div class="product-info">
        <div class="product-meta"><div><h3>${product.name}</h3><p>${product.description}</p></div><span class="price">Rs. ${product.price.toLocaleString("en-PK")}</span></div>
        <div class="product-actions"><input class="quantity" type="number" min="1" max="20" value="1" aria-label="Quantity for ${product.name}"><button class="button" type="button">Order this treat →</button></div>
      </div>`;
    card.querySelector("button").addEventListener("click", () => {
      const quantity = Number(card.querySelector(".quantity").value);
      if (!Number.isInteger(quantity) || quantity < 1 || quantity > 20) {
        showToast("Please choose a quantity between 1 and 20.");
        return;
      }
      const code = makeCode();
      saveRecord({type:"Product order",code,name:product.name,quantity,total:product.price*quantity,status:"Received",createdAt:new Date().toISOString()});
      showToast(`Demo order saved. Your tracking code is ${code}`);
      document.getElementById("trackingCode").value = code;
      document.getElementById("track").scrollIntoView({behavior:"smooth"});
    });
    grid.appendChild(card);
  });
}

document.getElementById("categoryFilters").addEventListener("click", event => {
  const button = event.target.closest("button[data-category]");
  if (!button) return;
  activeCategory = button.dataset.category;
  document.querySelectorAll(".filter").forEach(item => item.classList.toggle("active", item === button));
  renderProducts();
});
document.getElementById("searchInput").addEventListener("input", renderProducts);

const cakeDate = document.getElementById("cakeDate");
const today = new Date();
cakeDate.min = new Date(today.getTime() - today.getTimezoneOffset()*60000).toISOString().slice(0,10);

document.getElementById("cakeForm").addEventListener("submit", event => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const code = makeCode();
  const record = {
    type:"Custom cake request", code, name:form.get("name"), phone:form.get("phone"),
    flavour:form.get("flavour"), weight:form.get("weight"), theme:form.get("theme"),
    message:form.get("message"), date:form.get("date"), slot:form.get("slot"),
    status:"Request received", createdAt:new Date().toISOString()
  };
  saveRecord(record);
  event.currentTarget.reset();
  cakeDate.min = new Date().toISOString().slice(0,10);
  document.getElementById("trackingCode").value = code;
  showToast(`Cake request saved in this browser. Your code: ${code}`);
  document.getElementById("track").scrollIntoView({behavior:"smooth"});
});

document.getElementById("trackForm").addEventListener("submit", event => {
  event.preventDefault();
  const code = document.getElementById("trackingCode").value.trim().toUpperCase();
  const result = document.getElementById("trackingResult");
  const record = getRecords().find(item => item.code.toUpperCase() === code);
  result.classList.remove("error");
  if (!record) {
    result.classList.add("error");
    result.textContent = "No matching demo record found in this browser. Check your code.";
    return;
  }
  const detail = record.type === "Product order"
    ? `${record.quantity} × ${record.name} · Rs. ${record.total.toLocaleString("en-PK")}`
    : `${record.flavour} · ${record.weight} · ${record.theme} · Pickup ${record.date}, ${record.slot}`;
  result.innerHTML = `<strong>${record.type}</strong><br>${detail}<br><span class="status-pill">${record.status}</span>`;
});

document.getElementById("menuToggle").addEventListener("click", () => {
  document.getElementById("navLinks").classList.toggle("open");
});
document.querySelectorAll("#navLinks a").forEach(link => link.addEventListener("click", () => document.getElementById("navLinks").classList.remove("open")));
document.getElementById("year").textContent = new Date().getFullYear();
renderProducts();
