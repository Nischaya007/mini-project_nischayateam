// =============================================
//  CARDYZE – Banking Frontend JavaScript
//  Student Project – Medicaps University
// =============================================

// ---- Data ----
// const CARDS_DATA = [
//   {
//     bank: "HDFC Bank",
//     name: "Regalia Credit Card",
//     number: "**** **** **** 4827",
//     limit: "1,00,000",
//     used: "22,400",
//     expiry: "09/27",
//     style: "cc-1",
//     rewards: { dining: 5, travel: 5, shopping: 2, groceries: 2, default: 1 }
//   },
//   {
//     bank: "SBI Card",
//     name: "Cashback Credit Card",
//     number: "**** **** **** 3195",
//     limit: "80,000",
//     used: "18,500",
//     expiry: "03/26",
//     style: "cc-2",
//     rewards: { groceries: 5, utilities: 5, dining: 2, default: 1 }
//   },
//   {
//     bank: "Axis Bank",
//     name: "Flipkart Credit Card",
//     number: "**** **** **** 7061",
//     limit: "1,00,000",
//     used: "31,200",
//     expiry: "11/28",
//     style: "cc-3",
//     rewards: { shopping: 5, dining: 4, travel: 2, default: 1.5 }
//   },
//   {
//     bank: "ICICI Bank",
//     name: "Amazon Pay Card",
//     number: "**** **** **** 5543",
//     limit: "70,000",
//     used: "12,100",
//     expiry: "06/27",
//     style: "cc-4",
//     rewards: { shopping: 5, fuel: 2, groceries: 3, default: 1 }
//   }
// ];

// 
const BANK_NAMES = [
  "HDFC Bank", "SBI Card", "ICICI Bank", "Axis Bank",
  "Kotak Mahindra", "IndusInd Bank", "Yes Bank",
  "AU Small Finance", "RBL Bank", "IDFC First Bank"
];

const CARD_TYPES = [
  "Platinum Card", "Gold Card", "Signature Card",
  "Millennia Card", "Select Card", "Prime Card",
  "Elite Card", "Rewards Card", "Cashback Card",
  "Travel Card", "Fuel Card", "Shopping Card"
];
const CARDS_DATA = [
  {
    bank: "HDFC Bank",
    name: "Regalia Credit Card",
    number: "**** **** **** 4827",
    limit: "1,00,000",
    used: "22,400",
    expiry: "09/27",
    style: "cc-1",
    interest: "3.2%",
    deadline: "20 days",
    efficiency: "High",
    maxSpend: "₹1,00,000",
    rewards: { Dining: 5, Travel: 5, Shopping: 2, Groceries: 2, default: 1 }
  },
  {
    bank: "SBI Card",
    name: "Cashback Card",
    number: "**** **** **** 3195",
    limit: "80,000",
    used: "18,500",
    expiry: "03/26",
    style: "cc-2",
    interest: "3.5%",
    deadline: "18 days",
    efficiency: "Medium",
    maxSpend: "₹80,000",
    rewards: { Groceries: 5, Utilities: 5, Dining: 2, default: 1 }
  },
  {
    bank: "Axis Bank",
    name: "Flipkart Card",
    number: "**** **** **** 7061",
    limit: "1,00,000",
    used: "31,200",
    expiry: "11/28",
    style: "cc-3",
    interest: "3.3%",
    deadline: "21 days",
    efficiency: "High",
    maxSpend: "₹1,00,000",
    rewards: { Shopping: 5, Dining: 4, Travel: 2, default: 1.5 }
  },
  {
    bank: "ICICI Bank",
    name: "Amazon Pay",
    number: "**** **** **** 5543",
    limit: "70,000",
    used: "12,100",
    expiry: "06/27",
    style: "cc-4",
    interest: "3.1%",
    deadline: "22 days",
    efficiency: "High",
    maxSpend: "₹70,000",
    rewards: { Shopping: 5, Fuel: 2, Groceries: 3, default: 1 }
  }
];

for (let i = 5; i <= 29; i++) {

  const bank = BANK_NAMES[i % BANK_NAMES.length];
  const type = CARD_TYPES[i % CARD_TYPES.length];

  CARDS_DATA.push({
    bank: bank,
    name: bank.split(" ")[0] + " " + type,  // clean name
    number: "**** **** **** " + (1000 + i),
    limit: (50000 + i * 3000).toLocaleString(),
    used: (20000 + i * 1500).toLocaleString(),
    expiry: "12/2" + (i % 10),
    style: "cc-" + ((i % 4) + 1),
    interest: (3 + (i % 3) * 0.2).toFixed(1) + "%",
    deadline: (18 + (i % 5)) + " days",
    efficiency: ["Low", "Medium", "High", "Very High"][i % 4],
    maxSpend: "₹" + (50000 + i * 3000),

    rewards: {
      Dining: (i % 5) + 1,
      Travel: (i % 4) + 1,
      Shopping: (i % 5) + 1,
      Groceries: (i % 3) + 1,
      Fuel: (i % 3) + 1,
      Utilities: (i % 4) + 1,
      default: 1
    }
  });
}
const TRANSACTIONS = [
  { merchant: "Swiggy", category: "Dining",    card: "HDFC Regalia",      amount: 580,  reward: 29,  date: "28 Feb 2025", status: "Settled" },
  { merchant: "Amazon",  category: "Shopping",  card: "ICICI Amazon Pay",  amount: 2400, reward: 120, date: "27 Feb 2025", status: "Settled" },
  { merchant: "IRCTC",   category: "Travel",    card: "HDFC Regalia",      amount: 3200, reward: 160, date: "26 Feb 2025", status: "Settled" },
  { merchant: "DMart",   category: "Groceries", card: "SBI Cashback",      amount: 1850, reward: 92,  date: "25 Feb 2025", status: "Settled" },
  { merchant: "BPCL",    category: "Fuel",      card: "ICICI Amazon Pay",  amount: 2000, reward: 40,  date: "24 Feb 2025", status: "Settled" },
  { merchant: "Netflix", category: "Entertainment", card: "Axis Flipkart", amount: 649,  reward: 9,   date: "23 Feb 2025", status: "Settled" },
  { merchant: "Zomato",  category: "Dining",    card: "HDFC Regalia",      amount: 740,  reward: 37,  date: "22 Feb 2025", status: "Settled" },
  { merchant: "Myntra",  category: "Shopping",  card: "Axis Flipkart",     amount: 1599, reward: 80,  date: "21 Feb 2025", status: "Settled" },
  { merchant: "Airtel",  category: "Utilities", card: "SBI Cashback",      amount: 499,  reward: 25,  date: "20 Feb 2025", status: "Settled" },
  { merchant: "Uber",    category: "Travel",    card: "Axis Flipkart",     amount: 420,  reward: 8,   date: "19 Feb 2025", status: "Pending" },
];

const CATEGORY_MAP = {
  "dining": "Dining", "shopping": "Shopping",
  "travel": "Travel", "groceries": "Groceries",
  "fuel": "Fuel", "entertainment": "Entertainment", "utilities": "Utilities"
};

const RECOMMENDATIONS = {
  "Dining":              { card: "HDFC Regalia",      bank: "HDFC Bank",  pct: "5%",   est: "Best dining rewards + premium lounge access",  score: 9.2 },
  "Shopping Online":     { card: "ICICI Amazon Pay",  bank: "ICICI Bank", pct: "5%",   est: "5% back on Amazon + partner brands",             score: 9.5 },
  "Travel":              { card: "HDFC Regalia",      bank: "HDFC Bank",  pct: "5%",   est: "Air miles + free lounge access worldwide",        score: 9.0 },
  "Groceries":           { card: "SBI Cashback",      bank: "SBI Card",   pct: "5%",   est: "Flat 5% cashback on grocery stores",             score: 9.3 },
  "Fuel":                { card: "ICICI Amazon Pay",  bank: "ICICI Bank", pct: "2%",   est: "Fuel surcharge waiver + 2% rewards",             score: 7.8 },
  "Entertainment":       { card: "Axis Flipkart",     bank: "Axis Bank",  pct: "4%",   est: "Bookmyshow offers + OTT subscription discounts",  score: 8.4 },
  "Utilities":           { card: "SBI Cashback",      bank: "SBI Card",   pct: "5%",   est: "Flat cashback on utility bill payments",          score: 9.1 },
};

// =============================================
// AUTH SYSTEM (LOGIN + REGISTER)
// =============================================

// ---- LOGIN ----
document.getElementById("loginBtn").addEventListener("click", async () => {

  const email = document.getElementById("loginUser").value.trim();
  const password = document.getElementById("loginPass").value.trim();

  if (!email || !password) {
    document.getElementById("loginError").textContent = "Please enter email and password";
    return;
  }

  try {
    const response = await fetch("http://localhost:5000/api/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ email, password })
    });

    const data = await response.json();

    if (response.ok) {
      // Save token
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      // Hide login
      document.getElementById("loginOverlay").classList.add("hidden");

      // Clear fields
      document.getElementById("loginUser").value = "";
      document.getElementById("loginPass").value = "";
      document.getElementById("loginError").textContent = "";

      initApp();
    } else {
      document.getElementById("loginError").textContent = data.message;
    }

  } catch (error) {
    console.error("Login error:", error);
    document.getElementById("loginError").textContent = "Server not running!";
  }
});


// Allow Enter key
document.getElementById("loginPass").addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    document.getElementById("loginBtn").click();
  }
});


// ---- SHOW REGISTER FORM ----
document.getElementById("showRegister").addEventListener("click", () => {
  document.getElementById("registerBox").style.display = "block";
});


// ---- REGISTER ----
document.getElementById("registerBtn").addEventListener("click", async () => {

  const name = document.getElementById("regName").value.trim();
  const email = document.getElementById("regEmail").value.trim();
  const password = document.getElementById("regPass").value.trim();

  if (!name || !email || !password) {
    document.getElementById("registerMsg").textContent = "All fields are required";
    return;
  }

  try {
    const response = await fetch("http://localhost:5000/api/auth/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ name, email, password })
    });

    const data = await response.json();

    if (response.ok) {
      document.getElementById("registerMsg").style.color = "green";
      document.getElementById("registerMsg").textContent = "Registration successful! Please login.";

      // Clear register fields
      document.getElementById("regName").value = "";
      document.getElementById("regEmail").value = "";
      document.getElementById("regPass").value = "";

    } else {
      document.getElementById("registerMsg").style.color = "red";
      document.getElementById("registerMsg").textContent = data.message;
    }

  } catch (error) {
    console.error("Register error:", error);
    document.getElementById("registerMsg").textContent = "Server error";
  }
});


// ---- LOGOUT ----
document.getElementById("logoutBtn").addEventListener("click", () => {

  localStorage.removeItem("token"); // remove token

  document.getElementById("loginOverlay").classList.remove("hidden");

  document.getElementById("loginUser").value = "";
  document.getElementById("loginPass").value = "";
  document.getElementById("loginError").textContent = "";
});
// ---- Nav ----
function showSection(id) {
  document.querySelectorAll(".section").forEach(s => s.classList.remove("active"));
  document.getElementById("sec-" + id).classList.add("active");
  document.querySelectorAll(".nav-item").forEach(a => a.classList.remove("active"));
  const activeNav = document.querySelector(`[data-section="${id}"]`);
  if (activeNav) activeNav.classList.add("active");
  // Update page title
  const titles = {
    dashboard: "Dashboard", cards: "My Cards", transactions: "Transactions",
    rewards: "Rewards", recommend: "Card Recommendation", "credit-health": "Credit Health", settings: "Settings"
  };
  document.getElementById("pageTitle").textContent = titles[id] || "Dashboard";
  // Close mobile sidebar
  document.getElementById("sidebar").classList.remove("open");
}

document.querySelectorAll(".nav-item[data-section]").forEach(a => {
  a.addEventListener("click", (e) => {
    e.preventDefault();
    showSection(a.dataset.section);
  });
});

document.getElementById("logoutBtn").addEventListener("click", () => {
  document.getElementById("loginOverlay").classList.remove("hidden");
  document.getElementById("loginUser").value = "";
  document.getElementById("loginPass").value = "";
  document.getElementById("loginError").textContent = "";
});

// Hamburger
document.getElementById("hamburger").addEventListener("click", () => {
  document.getElementById("sidebar").classList.toggle("open");
});

// ---- Date ----
function setDate() {
  const now = new Date();
  const opts = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  document.getElementById("topbarDate").textContent = now.toLocaleDateString('en-IN', opts);
}

// ---- Render Recent Transactions (Dashboard) ----
function renderRecentTxns() {
  const tbody = document.getElementById("recentTxns");
  tbody.innerHTML = TRANSACTIONS.slice(0, 5).map(t => `
    <tr>
      <td><strong>${t.merchant}</strong></td>
      <td><span class="stat-badge warn">${t.category}</span></td>
      <td style="color:var(--text-muted);font-size:0.82rem;">${t.card}</td>
      <td><strong>₹${t.amount.toLocaleString()}</strong></td>
      <td style="color:var(--success);font-weight:600;">+₹${t.reward}</td>
      <td style="color:var(--text-muted);font-size:0.8rem;">${t.date}</td>
    </tr>
  `).join("");
}

// ---- Render All Transactions ----
function renderAllTxns() {
  const tbody = document.getElementById("allTxns");
  tbody.innerHTML = TRANSACTIONS.map((t, i) => `
    <tr>
      <td style="color:var(--text-muted);font-size:0.8rem;">#${String(i+1).padStart(3,'0')}</td>
      <td><strong>${t.merchant}</strong></td>
      <td><span class="stat-badge warn">${t.category}</span></td>
      <td style="font-size:0.82rem;color:var(--text-muted);">${t.card}</td>
      <td><strong>₹${t.amount.toLocaleString()}</strong></td>
      <td style="color:var(--success);font-weight:600;">+₹${t.reward}</td>
      <td style="color:var(--text-muted);font-size:0.8rem;">${t.date}</td>
      <td><span class="badge-status ${t.status === 'Settled' ? 'badge-success' : 'badge-pending'}">${t.status}</span></td>
    </tr>
  `).join("");
}

// ---- Render Cards ----
// function renderCards() {
//   const grid = document.getElementById("cardsGrid");
//   grid.innerHTML = CARDS_DATA.map(c => `
//     <div class="cc-card ${c.style}">
//       <div>
//         <div class="cc-bank">${c.bank}</div>
//         <div class="cc-name">${c.name}</div>
//         <div class="cc-number">${c.number}</div>
//       </div>
//       <div class="cc-bottom">
//         <div>
//           <div class="cc-label">Credit Limit</div>
//           <div class="cc-val">₹${c.limit}</div>
//         </div>
//         <div>
//           <div class="cc-label">Used</div>
//           <div class="cc-val">₹${c.used}</div>
//         </div>
//         <div>
//           <div class="cc-label">Expires</div>
//           <div class="cc-val">${c.expiry}</div>
//         </div>
//       </div>
//     </div>
//   `).join("");
// }
function renderCards() {
  const grid = document.getElementById("cardsGrid");

  grid.innerHTML = CARDS_DATA.map((c, index) => `
    <div class="cc-card ${c.style}" onclick="toggleCard(${index})">
      <div>
        <div class="cc-bank">${c.bank}</div>
        <div class="cc-name">${c.name}</div>
        <div class="cc-number">${c.number}</div>
      </div>

      <div class="cc-bottom">
        <div>
          <div class="cc-label">Limit</div>
          <div class="cc-val">₹${c.limit}</div>
        </div>
        <div>
          <div class="cc-label">Used</div>
          <div class="cc-val">₹${c.used}</div>
        </div>
        <div>
          <div class="cc-label">Expiry</div>
          <div class="cc-val">${c.expiry}</div>
        </div>
      </div>

      <div class="extra-info" id="extra-${index}" style="display:none;">
        <div>💳 Max Spend: ${c.maxSpend}</div>
        <div>📅 Deadline: ${c.deadline}</div>
        <div>📊 Efficiency: ${c.efficiency}</div>
        <div>📈 Interest: ${c.interest}</div>
      </div>
    </div>
  `).join("");
}
function toggleCard(index) {
  const el = document.getElementById("extra-" + index);
  el.style.display = el.style.display === "none" ? "block" : "none";
}

// ---- Spending Chart ----
function initSpendingChart() {
  const ctx = document.getElementById("spendingChart").getContext("2d");
  new Chart(ctx, {
    type: "bar",
    data: {
      labels: ["Sep", "Oct", "Nov", "Dec", "Jan", "Feb"],
      datasets: [{
        label: "Spending (₹)",
        data: [42000, 51000, 38000, 67000, 55000, 84200],
        backgroundColor: "rgba(37,99,235,0.15)",
        borderColor: "#2563eb",
        borderWidth: 2,
        borderRadius: 7,
        borderSkipped: false,
      }]
    },
    options: {
      responsive: true,
      plugins: { legend: { display: false } },
      scales: {
        y: {
          ticks: { callback: v => "₹" + (v/1000) + "k", font: { size: 11 } },
          grid: { color: "#f1f5f9" }
        },
        x: { grid: { display: false }, ticks: { font: { size: 11 } } }
      }
    }
  });
}

// ---- Rewards Chart ----
function initRewardsChart() {
  const ctx = document.getElementById("rewardsChart").getContext("2d");
  new Chart(ctx, {
    type: "doughnut",
    data: {
      labels: ["HDFC Regalia", "SBI Cashback", "Axis Flipkart", "ICICI Amazon"],
      datasets: [{
        data: [2640, 1170, 1580, 1090],
        backgroundColor: ["#2563eb", "#78350f", "#064e3b", "#9f1239"],
        borderWidth: 3,
        borderColor: "#fff"
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: { position: "right", labels: { font: { size: 12 }, padding: 16 } }
      },
      cutout: "65%"
    }
  });
}

// ---- Score Chart ----
function initScoreChart() {
  const ctx = document.getElementById("scoreChart").getContext("2d");
  new Chart(ctx, {
    type: "line",
    data: {
      labels: ["Sep", "Oct", "Nov", "Dec", "Jan", "Feb"],
      datasets: [{
        label: "Credit Score",
        data: [738, 744, 750, 755, 758, 762],
        borderColor: "#16a34a",
        backgroundColor: "rgba(22,163,74,0.08)",
        fill: true,
        tension: 0.4,
        pointBackgroundColor: "#16a34a",
        pointRadius: 5,
        borderWidth: 2.5
      }]
    },
    options: {
      responsive: true,
      plugins: { legend: { display: false } },
      scales: {
        y: {
          min: 700, max: 800,
          ticks: { font: { size: 11 } },
          grid: { color: "#f1f5f9" }
        },
        x: { grid: { display: false }, ticks: { font: { size: 11 } } }
      }
    }
  });
}

// ---- Utilization Bars ----
function renderUtilizationBars() {
  const container = document.getElementById("utilizationBars");
  const util = [
    { name: "HDFC Regalia",     pct: 22, color: "#2563eb" },
    { name: "SBI Cashback",     pct: 23, color: "#92400e" },
    { name: "Axis Flipkart",    pct: 31, color: "#065f46" },
    { name: "ICICI Amazon Pay", pct: 17, color: "#9f1239" },
  ];
  container.innerHTML = util.map(u => `
    <div class="util-row">
      <div class="util-label">${u.name}</div>
      <div class="util-bar-bg">
        <div class="util-bar-fill" style="width:0;background:${u.color}" data-pct="${u.pct}"></div>
      </div>
      <div class="util-pct">${u.pct}%</div>
    </div>
  `).join("");
  // Animate bars
  setTimeout(() => {
    document.querySelectorAll(".util-bar-fill").forEach(bar => {
      bar.style.width = bar.dataset.pct + "%";
    });
  }, 200);
}

// ---- Card Recommendation ----
// document.getElementById("rcBtn").addEventListener("click", () => {
//   const category = document.getElementById("rcCategory").value;
//   const amount = parseFloat(document.getElementById("rcAmount").value);
//   const merchant = document.getElementById("rcMerchant").value || "Your Merchant";

//   if (!category) { alert("Please select a spending category."); return; }
//   if (!amount || amount <= 0) { alert("Please enter a valid amount."); return; }

//   const rec = RECOMMENDATIONS[category];
//   if (!rec) return;

//   const estimatedReward = (amount * parseFloat(rec.pct) / 100).toFixed(0);

//   document.getElementById("rcResult").style.display = "block";
//   document.getElementById("rcResultContent").innerHTML = `
//     <div class="rc-result-card">
//       <div class="rc-card-name">${rec.card}</div>
//       <div class="rc-card-reason">Best card for ${category} at ${merchant}</div>
//       <div class="rc-metrics">
//         <div class="rc-metric">
//           <div class="rc-metric-val">${rec.pct}</div>
//           <div class="rc-metric-lbl">Reward Rate</div>
//         </div>
//         <div class="rc-metric">
//           <div class="rc-metric-val">₹${parseInt(estimatedReward).toLocaleString()}</div>
//           <div class="rc-metric-lbl">Estimated Reward</div>
//         </div>
//         <div class="rc-metric">
//           <div class="rc-metric-val">${rec.score}/10</div>
//           <div class="rc-metric-lbl">Match Score</div>
//         </div>
//       </div>
//     </div>
//     <p style="font-size:0.84rem;color:var(--text-muted);margin-top:8px;padding:0 4px;">
//       ✅ <strong>${rec.est}</strong>
//     </p>
//     <p style="font-size:0.78rem;color:var(--text-muted);margin-top:10px;padding:0 4px;">
//       Issued by ${rec.bank} · Utilization within safe zone · No additional fees apply.
//     </p>
//   `;
// });
document.getElementById("rcBtn").addEventListener("click", () => {

  const category = document.getElementById("rcCategory").value;
  const amount = parseFloat(document.getElementById("rcAmount").value);
  const merchant = document.getElementById("rcMerchant").value || "Your Merchant";

  if (!category) {
    alert("Please select a category");
    return;
  }

  if (!amount || amount <= 0) {
    alert("Enter valid amount");
    return;
  }

  // ---- Calculate scores for ALL cards ----
  let scoredCards = CARDS_DATA.map(card => {

    let rewardRate = 1;

    if (card.rewards && card.rewards[category]) {
      rewardRate = card.rewards[category];
    } else if (card.rewards && card.rewards.default) {
      rewardRate = card.rewards.default;
    }

    const estimatedReward = (amount * rewardRate) / 100;

    return {
      ...card,
      rewardRate,
      estimatedReward,
      score: rewardRate * 10
    };
  });

  // ---- Sort best → worst ----
  scoredCards.sort((a, b) => b.score - a.score);

  // ---- Display all cards ----
  document.getElementById("rcResult").style.display = "block";

  document.getElementById("rcResultContent").innerHTML = scoredCards.map((c, i) => `
    <div class="rc-result-card" style="margin-bottom:15px;">
      
      <div class="rc-card-name">
        ${i === 0 ? "🥇 BEST: " : ""}${c.name}
      </div>

      <div class="rc-card-reason">
        Best for ${category} at ${merchant}
      </div>

      <div class="rc-metrics">
        <div class="rc-metric">
          <div class="rc-metric-val">${c.rewardRate}%</div>
          <div class="rc-metric-lbl">Reward</div>
        </div>

        <div class="rc-metric">
          <div class="rc-metric-val">₹${c.estimatedReward.toFixed(0)}</div>
          <div class="rc-metric-lbl">Earning</div>
        </div>

        <div class="rc-metric">
          <div class="rc-metric-val">${c.score}/10</div>
          <div class="rc-metric-lbl">Score</div>
        </div>
      </div>

      <p style="margin-top:8px;font-size:0.8rem;">
        💳 Limit: ₹${c.limit} | 📅 Deadline: ${c.deadline} | 📈 Interest: ${c.interest}
      </p>

    </div>
  `).join("");

});

// ---- Init App ----
function initApp() {
  // Update user info from localStorage
  const user = JSON.parse(localStorage.getItem("user"));
  if (user) {
    // Update sidebar
    document.getElementById("userAvatar").textContent = user.name.split(' ').map(n => n[0]).join('').toUpperCase();
    document.getElementById("userName").textContent = user.name;
    // Update welcome
    const firstName = user.name.split(' ')[0];
    document.getElementById("welcomeHeading").textContent = `Good Morning, ${firstName} 👋`;
    // Update settings
    document.getElementById("profileName").value = user.name;
    document.getElementById("profileEmail").value = user.email;
    document.getElementById("profilePhone").value = user.phone || '';
  }

  setDate();
  renderRecentTxns();
  renderAllTxns();
  renderCards();
  renderUtilizationBars();

  // Delay chart init slightly so canvases are visible
  setTimeout(() => {
    initSpendingChart();
    initRewardsChart();
    initScoreChart();
  }, 100);
}
