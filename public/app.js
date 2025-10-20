// ================================
// Recall Trading Dashboard Frontend
// ================================

// API base URL (disesuaikan jika backend beda port)
const API_BASE = "http://localhost:3000/api";

// ----------------------
// Page Navigation
// ----------------------
document.querySelectorAll(".sidebar li").forEach((li) => {
  li.addEventListener("click", () => {
    document.querySelectorAll(".sidebar li").forEach((x) => x.classList.remove("active"));
    li.classList.add("active");

    const page = li.dataset.page;
    document.querySelectorAll(".page").forEach((p) => p.classList.remove("active"));
    document.getElementById(`page-${page}`).classList.add("active");
    document.getElementById("page-title").innerText = li.textContent.trim();
  });
});

// ----------------------
// Fetch Portfolio / Balance
// ----------------------
async function loadPortfolio() {
  try {
    const res = await fetch(`${API_BASE}/portfolio`);
    const data = await res.json();

    const tbody = document.querySelector("#portfolio-table tbody");
    tbody.innerHTML = "";
    let totalUSD = 0;

    data.forEach((asset) => {
      totalUSD += asset.usd_value;
      tbody.innerHTML += `
        <tr>
          <td>${asset.token}</td>
          <td>${asset.amount}</td>
          <td>$${asset.usd_value.toFixed(2)}</td>
        </tr>
      `;
    });

    document.getElementById("balance-value").innerText = `$${totalUSD.toFixed(2)}`;
  } catch (err) {
    console.error("Error loading portfolio:", err);
  }
}

// ----------------------
// Load Tokens for Trade
// ----------------------
async function loadTokens() {
  try {
    const res = await fetch(`${API_BASE}/tokens`);
    const data = await res.json();

    const select = document.getElementById("token-select");
    select.innerHTML = "";
    data.forEach((t) => {
      const opt = document.createElement("option");
      opt.value = t.symbol;
      opt.textContent = `${t.name} (${t.symbol})`;
      select.appendChild(opt);
    });
  } catch (err) {
    console.error("Error loading tokens:", err);
  }
}

// ----------------------
// Load Trade History
// ----------------------
async function loadTrades() {
  try {
    const res = await fetch(`${API_BASE}/trades`);
    const data = await res.json();

    const tbody = document.querySelector("#trade-history tbody");
    tbody.innerHTML = "";

    data.forEach((t) => {
      tbody.innerHTML += `
        <tr>
          <td>${new Date(t.time).toLocaleString()}</td>
          <td>${t.token}</td>
          <td>${t.type}</td>
          <td>${t.amount}</td>
          <td>${t.status}</td>
        </tr>
      `;
    });

    document.getElementById("trade-count").innerText = data.length;
  } catch (err) {
    console.error("Error loading trades:", err);
  }
}

// ----------------------
// Manual Trade Submit
// ----------------------
document.getElementById("trade-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const token = document.getElementById("token-select").value;
  const type = document.getElementById("trade-type").value;
  const amount = parseFloat(document.getElementById("trade-amount").value);

  try {
    const res = await fetch(`${API_BASE}/trade`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token, type, amount }),
    });
    const result = await res.json();
    alert(result.message || "Trade executed!");
    loadTrades();
  } catch (err) {
    alert("Trade failed!");
    console.error(err);
  }
});

// ----------------------
// Extra Buttons
// ----------------------
document.getElementById("refresh-btn").addEventListener("click", () => {
  loadPortfolio();
  loadTrades();
});

document.getElementById("darkmode-toggle").addEventListener("click", () => {
  document.body.classList.toggle("dark");
});

// ----------------------
// Initial Load
// ----------------------
loadPortfolio();
loadTokens();
loadTrades();
