const FIREBASE_CONFIG = {
  apiKey: "AIzaSyDLIKAxwbXsSPrYG5IeU83NgE7P17kHdeQ",
  authDomain: "money-6fc36.firebaseapp.com",
  projectId: "money-6fc36",
  storageBucket: "money-6fc36.firebasestorage.app",
  messagingSenderId: "217679660287",
  appId: "1:217679660287:web:3a57590e97cd13a37238ca",
  measurementId: "G-1RGDG1C3HM"
};

const sections = [
  ["dashboard", "الرئيسية"],
  ["income", "الإيرادات"],
  ["expenses", "المصروفات"],
  ["budget", "الميزانية"],
  ["goals", "الأهداف المالية"],
  ["recurring", "المعاملات المتكررة"],
  ["analytics", "التحليلات"],
  ["calendar", "التقويم"],
  ["notifications", "الإشعارات"],
  ["settings", "الإعدادات"],
  ["profile", "الملف الشخصي"]
];

const categories = {
  income: ["الراتب", "عمل حر", "مكافأة", "استثمارات", "أخرى"],
  expense: ["السكن", "الطعام", "المواصلات", "الفواتير", "التعليم", "الصحة", "الترفيه", "السفر", "التسوق", "أخرى"],
  goals: ["صندوق الطوارئ", "الزواج", "السيارة", "السفر", "اللابتوب", "هدف مخصص"],
  currencies: ["AED", "USD", "JOD", "EUR"]
};

const fallbackDemoData = {
  user: {
    displayName: "أحمد السالم",
    email: "ahmed@example.com"
  },
  income: [
    { id: "inc-1", title: "الراتب", amount: 18000, category: "الراتب", date: "2026-06-01", notes: "تحويل شهري", recurring: true, salaryDate: "01" },
    { id: "inc-2", title: "عمل حر", amount: 3200, category: "عمل حر", date: "2026-06-11", notes: "مشروع تصميم", recurring: false },
    { id: "inc-3", title: "استثمارات", amount: 1050, category: "استثمارات", date: "2026-06-14", notes: "عوائد شهرية", recurring: true }
  ],
  expenses: [
    { id: "exp-1", amount: 6200, category: "السكن", date: "2026-06-02", description: "إيجار الشقة", recurring: true, attachmentUrl: "" },
    { id: "exp-2", amount: 1250, category: "الطعام", date: "2026-06-05", description: "مشتريات أسبوعية", recurring: false, attachmentUrl: "" },
    { id: "exp-3", amount: 680, category: "الفواتير", date: "2026-06-07", description: "كهرباء وإنترنت", recurring: true, attachmentUrl: "" },
    { id: "exp-4", amount: 1400, category: "الترفيه", date: "2026-06-15", description: "خروج وترفيه", recurring: false, attachmentUrl: "" },
    { id: "exp-5", amount: 920, category: "التسوق", date: "2026-06-16", description: "مستلزمات منزلية", recurring: false, attachmentUrl: "" }
  ],
  budgets: [
    { id: "bud-1", category: "السكن", limit: 6500, spent: 6200 },
    { id: "bud-2", category: "الطعام", limit: 2200, spent: 1250 },
    { id: "bud-3", category: "المواصلات", limit: 1100, spent: 560 },
    { id: "bud-4", category: "الفواتير", limit: 1200, spent: 680 },
    { id: "bud-5", category: "الصحة", limit: 800, spent: 220 },
    { id: "bud-6", category: "الترفيه", limit: 900, spent: 680 },
    { id: "bud-7", category: "التسوق", limit: 1100, spent: 920 },
    { id: "bud-8", category: "المدخرات", limit: 4200, spent: 2520 }
  ],
  savingGoals: [
    { id: "goal-1", title: "صندوق الطوارئ", targetAmount: 50000, currentAmount: 31000, deadline: "2027-03-31", notes: "ستة أشهر مصروفات" },
    { id: "goal-2", title: "السفر", targetAmount: 15000, currentAmount: 6200, deadline: "2026-11-30", notes: "رحلة نهاية العام" },
    { id: "goal-3", title: "السيارة", targetAmount: 80000, currentAmount: 18000, deadline: "2027-12-31", notes: "دفعة أولى" }
  ],
  recurringTransactions: [
    { id: "rec-1", title: "الراتب", amount: 18000, category: "الراتب", cycle: "شهري", nextDate: "2026-07-01", status: "active" },
    { id: "rec-2", title: "الإيجار", amount: 6200, category: "السكن", cycle: "شهري", nextDate: "2026-07-02", status: "active" },
    { id: "rec-3", title: "الإنترنت", amount: 280, category: "الفواتير", cycle: "شهري", nextDate: "2026-07-05", status: "paused" }
  ],
  notifications: [
    { id: "not-1", title: "اقتربت من حد الترفيه", message: "تم استخدام 76٪ من ميزانية الترفيه هذا الشهر.", read: false, type: "warn", createdAt: "2026-06-15" },
    { id: "not-2", title: "تم تحديث صندوق الطوارئ", message: "أصبحت نسبة التقدم 62٪.", read: true, type: "success", createdAt: "2026-06-14" }
  ],
  settings: {
    currency: "AED",
    theme: "dark",
    salaryDay: "01",
    savingsGoalRate: 15,
    emergencyGoalRate: 5,
    language: "ar"
  },
  transactions: []
};

const state = {
  route: "dashboard",
  theme: "dark",
  currency: "AED",
  authUser: null,
  profile: null,
  data: structuredClone(fallbackDemoData),
  filteredExpenses: [],
  calendarDate: new Date(),
  selectedDay: null,
  assistantMessages: [
    { role: "assistant", text: "مرحبًا، أنا مساعدك المالي. اسألني عن الشراء، المدخرات، أو الميزانية وسأجيبك بناءً على بياناتك." }
  ],
  simulator: {
    salaryIncrease: 20,
    carPayment: 1200,
    moveCity: 0
  },
  search: "",
  filters: {
    category: "الكل",
    amount: "",
    fromDate: "",
    toDate: ""
  },
  firebaseReady: false,
  storageReady: false,
  collectionsReady: false
};

const app = document.getElementById("app");
const overlayRoot = document.getElementById("overlay-root");
const modalRoot = document.getElementById("modal-root");

let db = null;
let auth = null;
let storage = null;
let unsubscribeAuth = null;
let collectionCache = {};
let activeFormMode = null;
let activeEditId = null;

document.documentElement.lang = "ar";
document.documentElement.dir = "rtl";

function arabicDate(value) {
  return new Intl.DateTimeFormat("ar-AE", {
    day: "numeric",
    month: "long",
    year: "numeric"
  }).format(new Date(value));
}

function arabicDayMonth(value) {
  return new Intl.DateTimeFormat("ar-AE", {
    day: "numeric",
    month: "short"
  }).format(new Date(value));
}

function formatMoney(amount) {
  const num = Number(amount || 0);
  return new Intl.NumberFormat("ar-AE", {
    style: "currency",
    currency: state.currency,
    maximumFractionDigits: 0
  }).format(num);
}

function formatPercent(value) {
  return `${Math.round(value)}٪`;
}

function uid(prefix = "id") {
  return `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2, 8)}`;
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function sum(list, getter) {
  return list.reduce((total, item) => total + Number(getter(item) || 0), 0);
}

function signedDeltaClass(value) {
  if (value > 0) return "trend-up";
  if (value < 0) return "trend-down";
  return "";
}

function diffChip(value) {
  const sign = value >= 0 ? "+" : "";
  return `${sign}${Math.round(value)}٪`;
}

function getStoredAppState() {
  try {
    return JSON.parse(localStorage.getItem("tharwa-app-state") || "{}");
  } catch {
    return {};
  }
}

function persistLocalState() {
  if (state.firebaseReady && state.authUser) return;
  const snapshot = {
    theme: state.theme,
    currency: state.currency,
    data: state.data,
    search: state.search,
    filters: state.filters,
    simulator: state.simulator
  };
  localStorage.setItem("tharwa-app-state", JSON.stringify(snapshot));
}

function applyStoredState() {
  const stored = getStoredAppState();
  if (stored.theme) state.theme = stored.theme;
  if (stored.currency) state.currency = stored.currency;
  if (stored.data) state.data = { ...structuredClone(fallbackDemoData), ...stored.data };
  if (stored.search != null) state.search = stored.search;
  if (stored.filters) state.filters = { ...state.filters, ...stored.filters };
  if (stored.simulator) state.simulator = { ...state.simulator, ...stored.simulator };
}

function initFirebase() {
  if (!window.firebase?.initializeApp) {
    return;
  }
  try {
    if (!firebase.apps.length) {
      firebase.initializeApp(FIREBASE_CONFIG);
      if (firebase.analytics) {
        firebase.analytics();
      }
    }
    db = firebase.firestore();
    auth = firebase.auth();
    storage = firebase.storage();
    state.firebaseReady = true;
    state.storageReady = true;
  } catch (error) {
    console.warn("تعذر تهيئة Firebase", error);
  }
}

function signOutIfNeeded() {
  if (auth?.signOut) {
    return auth.signOut();
  }
  state.authUser = null;
  render();
}

function routeTo(section) {
  state.route = section;
  if (!state.authUser) {
    state.route = "login";
  }
  render();
}

function setTheme(theme) {
  state.theme = theme;
  document.body.classList.toggle("light", theme === "light");
  persistLocalState();
  render();
}

function setCurrency(currency) {
  state.currency = currency;
  persistLocalState();
  render();
}

function loadFirebaseCollections() {
  if (!db || !state.authUser) {
    state.data = structuredClone(fallbackDemoData);
    applyStoredState();
    state.collectionsReady = true;
    render();
    return;
  }

  const uidValue = state.authUser.uid;
  const collections = [
    "income",
    "expenses",
    "budgets",
    "savingGoals",
    "recurringTransactions",
    "notifications",
    "transactions",
    "settings"
  ];

  Promise.all(
    collections.map(async (name) => {
      const snapshot = await db.collection(name).where("userId", "==", uidValue).get();
      collectionCache[name] = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
    })
  )
    .then(async () => {
      const profileSnap = await db.collection("users").doc(uidValue).get();
      state.profile = profileSnap.exists ? profileSnap.data() : null;
      state.data = {
        ...structuredClone(fallbackDemoData),
        ...collectionCache,
        user: {
          displayName: state.authUser.displayName || state.profile?.displayName || "مستخدم",
          email: state.authUser.email || state.profile?.email || ""
        },
        settings: {
          ...fallbackDemoData.settings,
          ...(collectionCache.settings?.[0] || state.profile?.settings || {})
        }
      };

      if (!collectionCache.notifications?.length) {
        state.data.notifications = structuredClone(fallbackDemoData.notifications);
      }

      if (state.data.settings?.theme) {
        state.theme = state.data.settings.theme;
      }
      if (state.data.settings?.currency) {
        state.currency = state.data.settings.currency;
      }
      document.body.classList.toggle("light", state.theme === "light");
      state.collectionsReady = true;
      persistLocalState();
      render();
    })
    .catch((error) => {
      console.warn("تعذر تحميل بيانات Firestore، سيتم استخدام بيانات العرض.", error);
      state.data = structuredClone(fallbackDemoData);
      state.collectionsReady = true;
      render();
    });
}

function authListener() {
  if (!auth?.onAuthStateChanged) return;
  unsubscribeAuth = auth.onAuthStateChanged(async (user) => {
    state.authUser = user || null;
    if (user) {
      loadFirebaseCollections();
    } else {
      state.collectionsReady = false;
      state.profile = null;
      state.data = structuredClone(fallbackDemoData);
      applyStoredState();
      state.route = "login";
      document.body.classList.toggle("light", state.theme === "light");
      render();
    }
  });
}

async function signIn(email, password) {
  if (auth?.signInWithEmailAndPassword) {
    await auth.signInWithEmailAndPassword(email, password);
    return;
  }

  state.authUser = {
    uid: "local-demo-user",
    email,
    displayName: "مستخدم تجريبي"
  };
  state.route = "dashboard";
  render();
}

async function sendReset(email) {
  if (auth?.sendPasswordResetEmail) {
    await auth.sendPasswordResetEmail(email);
    return;
  }
  showToast("تم إرسال رابط إعادة تعيين كلمة المرور");
}

function showToast(message) {
  const toast = document.createElement("div");
  toast.className = "modal-overlay open";
  toast.innerHTML = `
    <div class="modal" style="width:min(460px,100%); text-align:center;">
      <div class="modal-title">${message}</div>
      <div style="margin-top:14px;" class="helper-text">سيتم إغلاق هذه الرسالة تلقائيًا بعد لحظات.</div>
    </div>
  `;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 1800);
}

function openModal(content) {
  modalRoot.innerHTML = `
    <div class="modal-overlay open" id="modal-overlay">
      <div class="modal">${content}</div>
    </div>
  `;
  overlayRoot.innerHTML = `<div class="backdrop open" id="backdrop"></div>`;
  overlayRoot.querySelector("#backdrop").addEventListener("click", closeModal);
}

function closeModal() {
  modalRoot.innerHTML = "";
  overlayRoot.innerHTML = "";
  activeFormMode = null;
  activeEditId = null;
}

function makeTransactionPayload(type, item) {
  return {
    userId: state.authUser.uid,
    type,
    title: item.title || item.category || item.name || "حركة مالية",
    amount: Number(item.amount || 0),
    category: item.category || "",
    createdAt: firebase?.firestore?.FieldValue?.serverTimestamp?.() || new Date().toISOString(),
    updatedAt: firebase?.firestore?.FieldValue?.serverTimestamp?.() || new Date().toISOString(),
    sourceId: item.id || ""
  };
}

async function saveItem(collection, payload, id = null) {
  const data = {
    ...payload,
    userId: state.authUser.uid,
    updatedAt: firebase?.firestore?.FieldValue?.serverTimestamp?.() || new Date().toISOString()
  };
  if (!id) {
    data.createdAt = firebase?.firestore?.FieldValue?.serverTimestamp?.() || new Date().toISOString();
  }

  if (db && state.authUser) {
    if (id) {
      await db.collection(collection).doc(id).set(data, { merge: true });
    } else {
      await db.collection(collection).add(data);
    }
  } else {
    const entry = { ...payload, id: id || uid(collection), userId: "local-demo-user" };
    if (id) {
      const index = state.data[collection].findIndex((row) => row.id === id);
      if (index >= 0) state.data[collection][index] = { ...state.data[collection][index], ...entry };
    } else {
      state.data[collection] = [entry, ...state.data[collection]];
    }
  }
  await refreshCollections();
}

async function deleteItem(collection, id) {
  if (db && state.authUser) {
    await db.collection(collection).doc(id).delete();
  } else {
    state.data[collection] = state.data[collection].filter((row) => row.id !== id);
  }
  await refreshCollections();
}

async function refreshCollections() {
  if (db && state.authUser) {
    loadFirebaseCollections();
  } else {
    persistLocalState();
    render();
  }
}

function mergeTransactions() {
  const incomeItems = (state.data.income || []).map((item) => ({
    id: item.id,
    type: "income",
    title: item.title,
    category: item.category,
    amount: Number(item.amount),
    date: item.date,
    recurring: item.recurring
  }));
  const expenseItems = (state.data.expenses || []).map((item) => ({
    id: item.id,
    type: "expense",
    title: item.description,
    category: item.category,
    amount: Number(item.amount),
    date: item.date,
    recurring: item.recurring
  }));
  return [...incomeItems, ...expenseItems].sort((a, b) => new Date(b.date) - new Date(a.date));
}

function financialSummary() {
  const incomeTotal = sum(state.data.income || [], (item) => item.amount);
  const expenseTotal = sum(state.data.expenses || [], (item) => item.amount);
  const recurringCosts = sum((state.data.recurringTransactions || []).filter((item) => item.status === "active"), (item) => item.amount);
  const savings = incomeTotal - expenseTotal - recurringCosts;
  const balance = savings;
  const savingsRate = incomeTotal ? clamp((savings / incomeTotal) * 100, -100, 100) : 0;
  const fixedCommitments = sum((state.data.expenses || []).filter((item) => item.recurring), (item) => item.amount);
  return {
    incomeTotal,
    expenseTotal,
    recurringCosts,
    savings,
    balance,
    savingsRate,
    fixedCommitments
  };
}

function budgetHealth() {
  const { incomeTotal, expenseTotal, savings, fixedCommitments } = financialSummary();
  const savingsRate = incomeTotal > 0 ? (savings / incomeTotal) * 100 : 0;
  const debtRatio = incomeTotal > 0 ? (fixedCommitments / incomeTotal) * 100 : 0;
  const expenseRatio = incomeTotal > 0 ? (expenseTotal / incomeTotal) * 100 : 0;
  const emergency = (state.data.savingGoals || []).find((goal) => goal.title.includes("الطوارئ"));
  const emergencyProgress = emergency ? (emergency.currentAmount / emergency.targetAmount) * 100 : 0;

  let score = 100;
  score -= clamp(28 - savingsRate, 0, 28);
  score -= clamp(debtRatio - 35, 0, 20);
  score -= clamp(expenseRatio - 70, 0, 16);
  score += clamp(emergencyProgress * 0.15, 0, 10);
  score -= state.data.notifications?.filter((item) => !item.read).length * 2;
  score = clamp(score, 0, 100);

  const band = score >= 90 ? "ممتاز" : score >= 70 ? "جيد" : score >= 50 ? "يحتاج تحسين" : "خطر مرتفع";
  return { score: Math.round(score), band, savingsRate, debtRatio, expenseRatio, emergencyProgress };
}

function smartRecommendations() {
  const { incomeTotal, expenseTotal, savings, fixedCommitments } = financialSummary();
  const recs = [];
  const rent = (state.data.expenses || []).find((item) => item.category === "السكن");
  const entertainment = (state.data.expenses || []).find((item) => item.category === "الترفيه");
  const shopping = (state.data.expenses || []).find((item) => item.category === "التسوق");

  if (rent && incomeTotal) {
    const ratio = (rent.amount / incomeTotal) * 100;
    if (ratio > 35) {
      recs.push(`مصروف السكن يستهلك ${formatPercent(ratio)} من دخلك الشهري. حاول خفضه أو إعادة التفاوض عليه.`);
    }
  }

  if (entertainment && savings < incomeTotal * 0.12) {
    recs.push("مصاريف الترفيه أعلى من المستوى الموصى به مقارنة بالمدخرات الحالية.");
  }

  if (shopping && incomeTotal) {
    const savingBoost = Math.round(shopping.amount * 0.1);
    recs.push(`يمكنك توفير ${formatMoney(savingBoost)} شهريًا إذا خفضت التسوق بنسبة 10٪.`);
  }

  if (incomeTotal && fixedCommitments / incomeTotal > 0.5) {
    recs.push("الالتزامات الثابتة مرتفعة؛ أعطِ أولوية لإعادة توزيع الميزانية الشهرية.");
  }

  if (recs.length === 0) {
    recs.push("وضعك الحالي متوازن. استمر في رفع المدخرات بنسبة 5٪ شهريًا لمزيد من الأمان.");
  }

  return recs.slice(0, 4);
}

function generateBudgetPlan() {
  const { incomeTotal, expenseTotal, savings } = financialSummary();
  const disposable = Math.max(incomeTotal - expenseTotal, 0);
  const fixedRatio = incomeTotal ? expenseTotal / incomeTotal : 0;
  const base = [
    ["السكن", 30],
    ["الطعام", 15],
    ["المواصلات", 10],
    ["الفواتير", 10],
    ["الصحة", 5],
    ["الترفيه", 5],
    ["التسوق", 5],
    ["المدخرات", 15],
    ["صندوق الطوارئ", 5]
  ];

  const adjustments = fixedRatio > 0.5 ? -6 : fixedRatio > 0.35 ? -3 : 0;
  return base.map(([label, pct]) => {
    let adjusted = pct;
    if (label === "السكن" && fixedRatio > 0.4) adjusted += 5;
    if (label === "المدخرات" || label === "صندوق الطوارئ") adjusted += state.data.settings?.savingsGoalRate ? 0 : 0;
    if (label === "الترفيه" || label === "التسوق") adjusted += adjustments;
    adjusted = clamp(adjusted, 2, 40);
    return {
      label,
      percent: adjusted,
      amount: Math.round((disposable * adjusted) / 100),
      remaining: Math.max(Math.round((disposable * adjusted) / 100) - getBudgetSpent(label), 0)
    };
  });
}

function getBudgetSpent(category) {
  const expense = (state.data.expenses || []).filter((item) => item.category === category);
  if (category === "المدخرات" || category === "صندوق الطوارئ") {
    return 0;
  }
  return sum(expense, (item) => item.amount);
}

function scenarioSummary() {
  const { incomeTotal, expenseTotal } = financialSummary();
  const increase = state.simulator.salaryIncrease / 100;
  const movedIncome = incomeTotal * (1 + increase);
  const simulatedExpenses = expenseTotal + Number(state.simulator.carPayment || 0) + Number(state.simulator.moveCity || 0);
  const yearlySavings = Math.max((movedIncome - simulatedExpenses) * 12, 0);
  const savingsRate = movedIncome ? ((movedIncome - simulatedExpenses) / movedIncome) * 100 : 0;
  const score = clamp(budgetHealth().score + (state.simulator.salaryIncrease / 4) - (state.simulator.carPayment / 250), 0, 100);
  return {
    income: movedIncome,
    expenses: simulatedExpenses,
    yearlySavings,
    savingsRate,
    score: Math.round(score)
  };
}

function assistantReply(message) {
  const text = message.trim();
  const { incomeTotal, expenseTotal, savings, recurringCosts } = financialSummary();
  const monthlySavings = savings;
  const yearlySavings = monthlySavings * 12;
  const available = incomeTotal - expenseTotal;
  const budgetRemaining = generateBudgetPlan().reduce((total, item) => total + item.remaining, 0);
  const score = budgetHealth().score;

  if (!text) {
    return "اكتب سؤالك المالي وسأجيبك مباشرة.";
  }
  if (text.includes("أستطيع شراء") || text.includes("هل أستطيع شراء") || text.includes("شراء هذا المنتج")) {
    const amount = extractAmount(text);
    if (!amount) {
      return `بناءً على بياناتك الحالية، لديك ${formatMoney(available)} شهريًا قبل الطوارئ. أرسل لي سعر المنتج وسأقيّمه لك بدقة.`;
    }
    return amount <= available * 0.35
      ? `نعم، يبدو الشراء ممكنًا إذا لم يتجاوز ${formatMoney(amount)} حدودك المرنة الحالية. بعده سيبقى لديك هامش جيد قدره ${formatMoney(Math.max(available - amount, 0))}.`
      : `الشراء ممكن نظريًا، لكن سيستهلك جزءًا كبيرًا من المبلغ المتاح. الأفضل تأجيله أو تقسيمه على دفعات حتى لا تتأثر المدخرات.`;
  }

  if (text.includes("كم سأدخر") || text.includes("كم سأوفر") || text.includes("هذا العام")) {
    return `بحسب أرقامك الحالية، يمكنك ادخار نحو ${formatMoney(yearlySavings)} خلال هذا العام إذا استمر نفس النمط المالي.`;
  }

  if (text.includes("هل مصاريفي مرتفعة") || text.includes("مصاريفي مرتفعة") || text.includes("أصرف")) {
    const ratio = financialSummary().expenseTotal / Math.max(incomeTotal, 1) * 100;
    return ratio > 70
      ? `نعم، مصروفاتك مرتفعة نسبيًا عند ${formatPercent(ratio)} من دخلك. خفّض الترفيه والتسوق أولًا لرفع المدخرات.`
      : `مصاريفك ضمن نطاق جيد نسبيًا عند ${formatPercent(ratio)} من الدخل. استمر في المراقبة الأسبوعية.`;
  }

  if (text.includes("أفضل ميزانية") || text.includes("الميزانية المناسبة") || text.includes("راتبي")) {
    return `الدرجة المالية الحالية ${score}/100. أنسب نقطة بداية هي توجيه 30٪ للسكن، 15٪ للطعام، 10٪ للمواصلات، 15٪ للمدخرات، و5٪ لصندوق الطوارئ، مع تعديل النسب حسب الالتزامات الثابتة.`;
  }

  if (text.includes("كيف أحسن") || text.includes("تحسين وضعي") || text.includes("أحسن وضعي")) {
    return `لتحسين وضعك، ارفع الادخار الشهري، وقلّص الالتزامات غير الضرورية، ووجّه أي دخل إضافي لصندوق الطوارئ حتى يصل إلى 6 أشهر مصروفات.`;
  }

  if (text.includes("بقي من ميزانيتي") || text.includes("ميزانيتي هذا الشهر")) {
    return `المتبقي لك هذا الشهر يقارب ${formatMoney(Math.max(budgetRemaining, 0))} مع احتساب التوزيع المقترح والالتزامات الحالية.`;
  }

  if (text.includes("الديون") || text.includes("الالتزامات")) {
    return `الالتزامات الثابتة الحالية تساوي تقريبًا ${formatMoney(financialSummary().fixedCommitments)} شهريًا، لذا من الأفضل إبقاؤها تحت السيطرة وعدم تجاوز 40٪ من الدخل.`;
  }

  return `بناءً على بياناتك، وضعك المالي الحالي جيد نسبيًا. إجمالي الدخل ${formatMoney(incomeTotal)}، المصروفات ${formatMoney(expenseTotal)}، والمدخرات المتوقعة ${formatMoney(monthlySavings)} شهريًا.`;
}

function extractAmount(text) {
  const match = text.match(/([\d,]+)\s*(?:درهم|AED|aed)?/i);
  return match ? Number(match[1].replace(/,/g, "")) : null;
}

async function handleFileUpload(file) {
  if (!file) return "";
  if (storage && state.authUser) {
    const path = `users/${state.authUser.uid}/expenses/${Date.now()}-${file.name}`;
    const ref = storage.ref().child(path);
    await ref.put(file);
    return ref.getDownloadURL();
  }
  return await new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.readAsDataURL(file);
  });
}

function openIncomeModal(item = null) {
  activeFormMode = "income";
  activeEditId = item?.id || null;
  openModal(`
    <div class="modal-head">
      <div>
        <h2 class="modal-title">${item ? "تعديل الإيراد" : "إضافة إيراد"}</h2>
        <p class="panel-sub">سجّل الراتب أو العمل الحر أو الاستثمارات مع ملاحظات والتكرار.</p>
      </div>
      <button class="btn btn-secondary" data-close>إغلاق</button>
    </div>
    <form id="income-form" class="stack">
      <div class="form-grid">
        <div><label class="helper-text">العنوان</label><input class="input" name="title" required value="${item?.title || ""}" /></div>
        <div><label class="helper-text">المبلغ</label><input class="input" name="amount" type="number" min="0" required value="${item?.amount || ""}" /></div>
        <div><label class="helper-text">الفئة</label><select class="select" name="category">${categories.income.map((c) => `<option ${item?.category === c ? "selected" : ""}>${c}</option>`).join("")}</select></div>
        <div><label class="helper-text">التاريخ</label><input class="input" name="date" type="date" required value="${item?.date || new Date().toISOString().slice(0, 10)}" /></div>
        <div><label class="helper-text">يوم الراتب</label><input class="input" name="salaryDate" placeholder="01" value="${item?.salaryDate || ""}" /></div>
        <div style="display:grid; gap:8px;"><label class="helper-text">متكرر</label><label class="chip" style="justify-content:space-between; padding:12px 14px;"><span>نعم</span><input type="checkbox" name="recurring" ${item?.recurring ? "checked" : ""} /></label></div>
      </div>
      <div><label class="helper-text">ملاحظات</label><textarea class="textarea" name="notes">${item?.notes || ""}</textarea></div>
      <div class="form-actions">
        <button class="btn btn-primary" type="submit">${item ? "حفظ التعديل" : "إضافة الإيراد"}</button>
        <button class="btn btn-secondary" type="button" data-close>إلغاء</button>
      </div>
    </form>
  `);
  bindModalClose();
  document.getElementById("income-form").addEventListener("submit", async (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const payload = {
      title: form.get("title"),
      amount: Number(form.get("amount")),
      category: form.get("category"),
      date: form.get("date"),
      notes: form.get("notes"),
      recurring: form.get("recurring") === "on",
      salaryDate: form.get("salaryDate")
    };
    await saveItem("income", payload, activeEditId);
    await saveItem("transactions", makeTransactionPayload("income", payload), null);
    closeModal();
  });
}

function openExpenseModal(item = null) {
  activeFormMode = "expense";
  activeEditId = item?.id || null;
  openModal(`
    <div class="modal-head">
      <div>
        <h2 class="modal-title">${item ? "تعديل مصروف" : "إضافة مصروف"}</h2>
        <p class="panel-sub">أضف المصروفات مع التاريخ والتكرار ومرفق الصورة إن وجد.</p>
      </div>
      <button class="btn btn-secondary" data-close>إغلاق</button>
    </div>
    <form id="expense-form" class="stack">
      <div class="form-grid">
        <div><label class="helper-text">المبلغ</label><input class="input" name="amount" type="number" min="0" required value="${item?.amount || ""}" /></div>
        <div><label class="helper-text">الفئة</label><select class="select" name="category">${categories.expense.map((c) => `<option ${item?.category === c ? "selected" : ""}>${c}</option>`).join("")}</select></div>
        <div><label class="helper-text">التاريخ</label><input class="input" name="date" type="date" required value="${item?.date || new Date().toISOString().slice(0, 10)}" /></div>
        <div style="display:grid; gap:8px;"><label class="helper-text">متكرر</label><label class="chip" style="justify-content:space-between; padding:12px 14px;"><span>نعم</span><input type="checkbox" name="recurring" ${item?.recurring ? "checked" : ""} /></label></div>
        <div><label class="helper-text">مرفق صورة</label><input class="input" name="attachment" type="file" accept="image/*" /></div>
      </div>
      <div><label class="helper-text">الوصف</label><textarea class="textarea" name="description">${item?.description || ""}</textarea></div>
      <div class="form-actions">
        <button class="btn btn-primary" type="submit">${item ? "حفظ التعديل" : "إضافة المصروف"}</button>
        <button class="btn btn-secondary" type="button" data-close>إلغاء</button>
      </div>
    </form>
  `);
  bindModalClose();
  document.getElementById("expense-form").addEventListener("submit", async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const file = data.get("attachment");
    const attachmentUrl = file && file.size ? await handleFileUpload(file) : item?.attachmentUrl || "";
    const payload = {
      amount: Number(data.get("amount")),
      category: data.get("category"),
      date: data.get("date"),
      description: data.get("description"),
      recurring: data.get("recurring") === "on",
      attachmentUrl
    };
    await saveItem("expenses", payload, activeEditId);
    await saveItem("transactions", makeTransactionPayload("expense", { ...payload, title: payload.description }), null);
    closeModal();
  });
}

function openBudgetModal(item = null) {
  activeFormMode = "budget";
  activeEditId = item?.id || null;
  openModal(`
    <div class="modal-head">
      <div>
        <h2 class="modal-title">${item ? "تعديل ميزانية" : "إضافة ميزانية"}</h2>
        <p class="panel-sub">حدد حدود الإنفاق وراقب نسبة الصرف والرصيد المتبقي.</p>
      </div>
      <button class="btn btn-secondary" data-close>إغلاق</button>
    </div>
    <form id="budget-form" class="stack">
      <div class="form-grid">
        <div><label class="helper-text">الفئة</label><select class="select" name="category">${categories.expense.concat(["المدخرات", "صندوق الطوارئ"]).map((c) => `<option ${item?.category === c ? "selected" : ""}>${c}</option>`).join("")}</select></div>
        <div><label class="helper-text">الحد الشهري</label><input class="input" name="limit" type="number" min="0" required value="${item?.limit || ""}" /></div>
        <div><label class="helper-text">المصروف الحالي</label><input class="input" name="spent" type="number" min="0" required value="${item?.spent || ""}" /></div>
      </div>
      <div class="form-actions">
        <button class="btn btn-primary" type="submit">${item ? "حفظ التعديل" : "إضافة الميزانية"}</button>
        <button class="btn btn-secondary" type="button" data-close>إلغاء</button>
      </div>
    </form>
  `);
  bindModalClose();
  document.getElementById("budget-form").addEventListener("submit", async (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    await saveItem(
      "budgets",
      {
        category: form.get("category"),
        limit: Number(form.get("limit")),
        spent: Number(form.get("spent"))
      },
      activeEditId
    );
    closeModal();
  });
}

function openGoalModal(item = null) {
  activeFormMode = "goals";
  activeEditId = item?.id || null;
  openModal(`
    <div class="modal-head">
      <div>
        <h2 class="modal-title">${item ? "تعديل هدف" : "إضافة هدف ادخار"}</h2>
        <p class="panel-sub">أضف الهدف الحالي مع التقدم والموعد النهائي والملاحظات.</p>
      </div>
      <button class="btn btn-secondary" data-close>إغلاق</button>
    </div>
    <form id="goal-form" class="stack">
      <div class="form-grid">
        <div><label class="helper-text">الاسم</label><input class="input" name="title" required value="${item?.title || ""}" /></div>
        <div><label class="helper-text">الهدف</label><input class="input" name="targetAmount" type="number" min="0" required value="${item?.targetAmount || ""}" /></div>
        <div><label class="helper-text">المبلغ الحالي</label><input class="input" name="currentAmount" type="number" min="0" required value="${item?.currentAmount || ""}" /></div>
        <div><label class="helper-text">الموعد النهائي</label><input class="input" name="deadline" type="date" required value="${item?.deadline || new Date().toISOString().slice(0, 10)}" /></div>
        <div><label class="helper-text">الفئة</label><select class="select" name="category">${categories.goals.map((c) => `<option ${item?.category === c ? "selected" : ""}>${c}</option>`).join("")}</select></div>
      </div>
      <div><label class="helper-text">ملاحظات</label><textarea class="textarea" name="notes">${item?.notes || ""}</textarea></div>
      <div class="form-actions">
        <button class="btn btn-primary" type="submit">${item ? "حفظ التعديل" : "إضافة الهدف"}</button>
        <button class="btn btn-secondary" type="button" data-close>إلغاء</button>
      </div>
    </form>
  `);
  bindModalClose();
  document.getElementById("goal-form").addEventListener("submit", async (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    await saveItem(
      "savingGoals",
      {
        title: form.get("title"),
        targetAmount: Number(form.get("targetAmount")),
        currentAmount: Number(form.get("currentAmount")),
        deadline: form.get("deadline"),
        category: form.get("category"),
        notes: form.get("notes")
      },
      activeEditId
    );
    closeModal();
  });
}

function openRecurringModal(item = null) {
  activeFormMode = "recurring";
  activeEditId = item?.id || null;
  openModal(`
    <div class="modal-head">
      <div>
        <h2 class="modal-title">${item ? "تعديل معاملة متكررة" : "إضافة معاملة متكررة"}</h2>
        <p class="panel-sub">اربط البنود الشهرية الرئيسية مثل الراتب والإيجار والاشتراكات.</p>
      </div>
      <button class="btn btn-secondary" data-close>إغلاق</button>
    </div>
    <form id="recurring-form" class="stack">
      <div class="form-grid">
        <div><label class="helper-text">العنوان</label><input class="input" name="title" required value="${item?.title || ""}" /></div>
        <div><label class="helper-text">المبلغ</label><input class="input" name="amount" type="number" min="0" required value="${item?.amount || ""}" /></div>
        <div><label class="helper-text">الفئة</label><select class="select" name="category">${categories.income.concat(categories.expense).map((c) => `<option ${item?.category === c ? "selected" : ""}>${c}</option>`).join("")}</select></div>
        <div><label class="helper-text">الدورية</label><select class="select" name="cycle">${["شهري", "أسبوعي", "سنوي"].map((c) => `<option ${item?.cycle === c ? "selected" : ""}>${c}</option>`).join("")}</select></div>
        <div><label class="helper-text">التاريخ القادم</label><input class="input" name="nextDate" type="date" required value="${item?.nextDate || new Date().toISOString().slice(0, 10)}" /></div>
        <div><label class="helper-text">الحالة</label><select class="select" name="status">${["active", "paused"].map((c) => `<option value="${c}" ${item?.status === c ? "selected" : ""}>${c === "active" ? "نشط" : "متوقف"}</option>`).join("")}</select></div>
      </div>
      <div class="form-actions">
        <button class="btn btn-primary" type="submit">${item ? "حفظ التعديل" : "إضافة المعاملة"}</button>
        <button class="btn btn-secondary" type="button" data-close>إلغاء</button>
      </div>
    </form>
  `);
  bindModalClose();
  document.getElementById("recurring-form").addEventListener("submit", async (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    await saveItem(
      "recurringTransactions",
      {
        title: form.get("title"),
        amount: Number(form.get("amount")),
        category: form.get("category"),
        cycle: form.get("cycle"),
        nextDate: form.get("nextDate"),
        status: form.get("status")
      },
      activeEditId
    );
    closeModal();
  });
}

function bindModalClose() {
  modalRoot.querySelectorAll("[data-close]").forEach((button) => button.addEventListener("click", closeModal));
  document.getElementById("modal-overlay").addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeModal();
  });
}

function openAuthReset() {
  openModal(`
    <div class="modal-head">
      <div>
        <h2 class="modal-title">إعادة تعيين كلمة المرور</h2>
        <p class="panel-sub">أدخل البريد الإلكتروني لإرسال رابط إعادة التعيين.</p>
      </div>
      <button class="btn btn-secondary" data-close>إغلاق</button>
    </div>
    <form id="reset-form" class="stack">
      <div><label class="helper-text">البريد الإلكتروني</label><input class="input" name="email" type="email" required /></div>
      <div class="form-actions">
        <button class="btn btn-primary" type="submit">إرسال الرابط</button>
        <button class="btn btn-secondary" type="button" data-close>إلغاء</button>
      </div>
    </form>
  `);
  bindModalClose();
  document.getElementById("reset-form").addEventListener("submit", async (event) => {
    event.preventDefault();
    const email = new FormData(event.currentTarget).get("email");
    await sendReset(email);
    closeModal();
  });
}

function openProfileModal() {
  const userName = state.data.user?.displayName || state.authUser?.displayName || "مستخدم";
  openModal(`
    <div class="modal-head">
      <div>
        <h2 class="modal-title">الملف الشخصي</h2>
        <p class="panel-sub">حدّث بياناتك الأساسية وإعدادات الحساب.</p>
      </div>
      <button class="btn btn-secondary" data-close>إغلاق</button>
    </div>
    <form id="profile-form" class="stack">
      <div class="profile-grid" style="grid-template-columns: 0.8fr 1.2fr;">
        <div class="profile-card">
          <div class="avatar">${userName.slice(0, 1)}</div>
          <div class="helper-text">تم الربط مع Firebase Authentication للحسابات اليدوية فقط.</div>
        </div>
        <div class="profile-card">
          <div class="form-grid">
            <div><label class="helper-text">الاسم</label><input class="input" name="displayName" value="${userName}" /></div>
            <div><label class="helper-text">البريد الإلكتروني</label><input class="input" name="email" value="${state.authUser?.email || ""}" readonly /></div>
            <div><label class="helper-text">العملة</label><select class="select" name="currency">${categories.currencies.map((c) => `<option value="${c}" ${state.currency === c ? "selected" : ""}>${c}</option>`).join("")}</select></div>
            <div><label class="helper-text">يوم الراتب</label><input class="input" name="salaryDay" value="${state.data.settings?.salaryDay || "01"}" /></div>
          </div>
          <div class="form-actions" style="margin-top:14px;">
            <button class="btn btn-primary" type="submit">حفظ التغييرات</button>
            <button class="btn btn-danger" type="button" data-close>إغلاق</button>
          </div>
        </div>
      </div>
    </form>
  `);
  bindModalClose();
  document.getElementById("profile-form").addEventListener("submit", async (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const profilePayload = {
      displayName: form.get("displayName"),
      email: state.authUser?.email || String(form.get("email") || ""),
      currency: form.get("currency"),
      salaryDay: form.get("salaryDay")
    };
    state.data.user = { displayName: profilePayload.displayName, email: profilePayload.email };
    state.currency = profilePayload.currency;
    state.data.settings = { ...state.data.settings, currency: profilePayload.currency, salaryDay: profilePayload.salaryDay };
    if (db && state.authUser) {
      await db.collection("users").doc(state.authUser.uid).set(
        {
          ...profilePayload,
          userId: state.authUser.uid,
          updatedAt: firebase.firestore.FieldValue.serverTimestamp()
        },
        { merge: true }
      );
    }
    persistLocalState();
    closeModal();
    render();
  });
}

function handleAssistantSubmit(form) {
  const input = form.querySelector("input[name='assistant-message']");
  const text = input.value.trim();
  if (!text) return;
  state.assistantMessages.push({ role: "user", text });
  state.assistantMessages.push({ role: "assistant", text: assistantReply(text) });
  input.value = "";
  render(false);
}

function exportCSV() {
  const rows = [];
  const pushSection = (name, items) => {
    rows.push([`# ${name}`]);
    if (!items?.length) {
      rows.push(["لا توجد بيانات"]);
      rows.push([]);
      return;
    }
    const keys = Object.keys(items[0]);
    rows.push(keys);
    items.forEach((item) => rows.push(keys.map((key) => String(item[key] ?? ""))));
    rows.push([]);
  };

  pushSection("الإيرادات", state.data.income || []);
  pushSection("المصروفات", state.data.expenses || []);
  pushSection("الميزانيات", state.data.budgets || []);
  pushSection("الأهداف المالية", state.data.savingGoals || []);
  pushSection("المعاملات المتكررة", state.data.recurringTransactions || []);
  pushSection("الإشعارات", state.data.notifications || []);

  const csv = rows.map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(",")).join("\n");
  const blob = new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8;" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "ثروة-البيانات.csv";
  link.click();
  URL.revokeObjectURL(link.href);
}

function exportPDF() {
  const summary = financialSummary();
  const textLines = [
    "ثروة - تقرير مالي مختصر",
    `الدخل الشهري: ${formatMoney(summary.incomeTotal)}`,
    `المصروفات الشهرية: ${formatMoney(summary.expenseTotal)}`,
    `المدخرات الشهرية: ${formatMoney(summary.savings)}`,
    `درجة الصحة المالية: ${budgetHealth().score}/100`,
    `الرصيد الحالي: ${formatMoney(summary.balance)}`
  ];

  if (window.jspdf?.jsPDF) {
    const doc = new window.jspdf.jsPDF({ orientation: "p", unit: "pt", format: "a4" });
    doc.setFont("helvetica", "normal");
    doc.setFontSize(18);
    doc.text(textLines[0], 40, 40);
    doc.setFontSize(12);
    textLines.slice(1).forEach((line, index) => doc.text(line, 40, 80 + index * 22));
    doc.save("ثروة-تقرير-مالي.pdf");
    return;
  }

  const win = window.open("", "_blank", "width=900,height=700");
  win.document.write(`
    <html lang="ar" dir="rtl">
      <head><meta charset="utf-8"><title>ثروة - تقرير مالي</title></head>
      <body style="font-family:Cairo,Tajawal,sans-serif;padding:40px;">
        <h1>ثروة - تقرير مالي مختصر</h1>
        ${textLines.slice(1).map((line) => `<p>${line}</p>`).join("")}
        <script>window.print();<\/script>
      </body>
    </html>
  `);
  win.document.close();
}

function importBackup(file) {
  const reader = new FileReader();
  reader.onload = async () => {
    try {
      const data = JSON.parse(String(reader.result));
      state.data = { ...structuredClone(fallbackDemoData), ...data };
      if (data.currency) state.currency = data.currency;
      persistLocalState();
      render();
      showToast("تم استيراد البيانات بنجاح");
    } catch {
      showToast("تعذر استيراد الملف. تأكد من أنه نسخة احتياطية صحيحة.");
    }
  };
  reader.readAsText(file);
}

function deleteAllData() {
  state.data = structuredClone(fallbackDemoData);
  if (db && state.authUser) {
    Promise.all(
      ["income", "expenses", "budgets", "savingGoals", "recurringTransactions", "notifications", "transactions", "settings"].map((collection) =>
        db.collection(collection).where("userId", "==", state.authUser.uid).get().then((snap) => Promise.all(snap.docs.map((doc) => doc.ref.delete())))
      )
    ).then(() => {
      persistLocalState();
      render();
      showToast("تم حذف جميع البيانات");
    });
  } else {
    persistLocalState();
    render();
    showToast("تم حذف جميع البيانات");
  }
}

function bindAppEvents(root) {
  root.querySelectorAll("[data-route]").forEach((button) => {
    button.addEventListener("click", () => routeTo(button.dataset.route));
  });

  root.querySelectorAll("[data-theme]").forEach((button) => {
    button.addEventListener("click", () => setTheme(button.dataset.theme));
  });

  root.querySelectorAll("[data-currency]").forEach((button) => {
    button.addEventListener("click", () => setCurrency(button.dataset.currency));
  });

  root.querySelectorAll("[data-add-income]").forEach((button) => button.addEventListener("click", () => openIncomeModal()));
  root.querySelectorAll("[data-add-expense]").forEach((button) => button.addEventListener("click", () => openExpenseModal()));
  root.querySelectorAll("[data-add-budget]").forEach((button) => button.addEventListener("click", () => openBudgetModal()));
  root.querySelectorAll("[data-add-goal]").forEach((button) => button.addEventListener("click", () => openGoalModal()));
  root.querySelectorAll("[data-add-recurring]").forEach((button) => button.addEventListener("click", () => openRecurringModal()));
  root.querySelectorAll("[data-open-profile]").forEach((button) => button.addEventListener("click", () => openProfileModal()));
  root.querySelectorAll("[data-open-reset]").forEach((button) => button.addEventListener("click", openAuthReset));
  root.querySelectorAll("[data-signout]").forEach((button) => button.addEventListener("click", signOutIfNeeded));
  root.querySelectorAll("[data-export-csv]").forEach((button) => button.addEventListener("click", exportCSV));
  root.querySelectorAll("[data-export-pdf]").forEach((button) => button.addEventListener("click", exportPDF));
  root.querySelectorAll("[data-delete-all]").forEach((button) => button.addEventListener("click", deleteAllData));

  root.querySelectorAll("[data-toggle-drawer]").forEach((button) => {
    button.addEventListener("click", () => {
      document.getElementById("drawer").classList.toggle("open");
      document.getElementById("drawer-backdrop").classList.toggle("open");
    });
  });

  root.querySelectorAll("[data-close-drawer]").forEach((button) => {
    button.addEventListener("click", () => {
      document.getElementById("drawer").classList.remove("open");
      document.getElementById("drawer-backdrop").classList.remove("open");
    });
  });

  root.querySelectorAll("[data-update-day]").forEach((button) => {
    button.addEventListener("click", () => {
      state.selectedDay = button.dataset.updateDay;
      render();
    });
  });

  root.querySelectorAll("[data-notification-action='read']").forEach((button) => {
    button.addEventListener("click", async () => {
      const id = button.dataset.id;
      const item = state.data.notifications.find((row) => row.id === id);
      if (item) await saveItem("notifications", { ...item, read: true }, id);
    });
  });

  root.querySelectorAll("[data-notification-action='delete']").forEach((button) => {
    button.addEventListener("click", async () => {
      const id = button.dataset.id;
      await deleteItem("notifications", id);
    });
  });

  root.querySelectorAll("[data-edit-income]").forEach((button) => button.addEventListener("click", () => openIncomeModal(findById("income", button.dataset.id))));
  root.querySelectorAll("[data-delete-income]").forEach((button) => button.addEventListener("click", () => deleteItem("income", button.dataset.id)));
  root.querySelectorAll("[data-edit-expense]").forEach((button) => button.addEventListener("click", () => openExpenseModal(findById("expenses", button.dataset.id))));
  root.querySelectorAll("[data-delete-expense]").forEach((button) => button.addEventListener("click", () => deleteItem("expenses", button.dataset.id)));
  root.querySelectorAll("[data-edit-budget]").forEach((button) => button.addEventListener("click", () => openBudgetModal(findById("budgets", button.dataset.id))));
  root.querySelectorAll("[data-delete-budget]").forEach((button) => button.addEventListener("click", () => deleteItem("budgets", button.dataset.id)));
  root.querySelectorAll("[data-edit-goal]").forEach((button) => button.addEventListener("click", () => openGoalModal(findById("savingGoals", button.dataset.id))));
  root.querySelectorAll("[data-delete-goal]").forEach((button) => button.addEventListener("click", () => deleteItem("savingGoals", button.dataset.id)));
  root.querySelectorAll("[data-edit-recurring]").forEach((button) => button.addEventListener("click", () => openRecurringModal(findById("recurringTransactions", button.dataset.id))));
  root.querySelectorAll("[data-delete-recurring]").forEach((button) => button.addEventListener("click", () => deleteItem("recurringTransactions", button.dataset.id)));
  root.querySelectorAll("[data-toggle-recurring]").forEach((button) => {
    button.addEventListener("click", async () => {
      const item = findById("recurringTransactions", button.dataset.id);
      if (!item) return;
      item.status = item.status === "active" ? "paused" : "active";
      await saveItem("recurringTransactions", item, item.id);
    });
  });

  root.querySelector("#login-form")?.addEventListener("submit", async (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    try {
      await signIn(String(form.get("email")), String(form.get("password")));
      showToast("تم تسجيل الدخول بنجاح");
      state.route = "dashboard";
      render();
    } catch (error) {
      showToast("البريد الإلكتروني أو كلمة المرور غير صحيحة");
    }
  });

  root.querySelector("#assistant-form")?.addEventListener("submit", (event) => {
    event.preventDefault();
    handleAssistantSubmit(event.currentTarget);
  });

  root.querySelector("#assistant-form input")?.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      handleAssistantSubmit(event.currentTarget.form);
    }
  });

  root.querySelector("#search-input")?.addEventListener("input", (event) => {
    state.search = event.target.value;
    persistLocalState();
    render(false);
  });

  root.querySelectorAll("[data-filter-category]").forEach((button) => {
    button.addEventListener("click", () => {
      state.filters.category = button.dataset.filterCategory;
      persistLocalState();
      render();
    });
  });

  root.querySelectorAll("[data-filter-reset]").forEach((button) => {
    button.addEventListener("click", () => {
      state.filters = { category: "الكل", amount: "", fromDate: "", toDate: "" };
      render();
    });
  });

  root.querySelector("#expense-filters")?.addEventListener("change", (event) => {
    state.filters[event.target.name] = event.target.value;
    persistLocalState();
    render();
  });

  root.querySelector("#scenario-form")?.addEventListener("input", (event) => {
    const target = event.target;
    if (!target.name) return;
    state.simulator[target.name] = Number(target.value);
    persistLocalState();
    render(false);
  });

  root.querySelector("#settings-form")?.addEventListener("submit", async (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    state.currency = String(form.get("currency"));
    state.theme = String(form.get("theme"));
    state.data.settings = {
      ...state.data.settings,
      currency: state.currency,
      theme: state.theme,
      savingsGoalRate: Number(form.get("savingsGoalRate")),
      emergencyGoalRate: Number(form.get("emergencyGoalRate")),
      salaryDay: String(form.get("salaryDay"))
    };
    if (db && state.authUser) {
      await db.collection("users").doc(state.authUser.uid).set(
        {
          userId: state.authUser.uid,
          settings: state.data.settings,
          updatedAt: firebase.firestore.FieldValue.serverTimestamp()
        },
        { merge: true }
      );
      const settingsSnapshot = await db.collection("settings").where("userId", "==", state.authUser.uid).limit(1).get();
      if (settingsSnapshot.empty) {
        await db.collection("settings").add({
          ...state.data.settings,
          userId: state.authUser.uid,
          createdAt: firebase.firestore.FieldValue.serverTimestamp(),
          updatedAt: firebase.firestore.FieldValue.serverTimestamp()
        });
      } else {
        await settingsSnapshot.docs[0].ref.set(
          {
            ...state.data.settings,
            userId: state.authUser.uid,
            updatedAt: firebase.firestore.FieldValue.serverTimestamp()
          },
          { merge: true }
        );
      }
    }
    persistLocalState();
    setTheme(state.theme);
    showToast("تم حفظ الإعدادات");
  });

  root.querySelector("#import-input")?.addEventListener("change", (event) => {
    const file = event.target.files?.[0];
    if (file) importBackup(file);
  });

  root.querySelector("#calendar-month")?.addEventListener("change", (event) => {
    state.calendarDate = new Date(`${event.target.value}-01T00:00:00`);
    render();
  });
}

function findById(collection, id) {
  return (state.data[collection] || []).find((item) => item.id === id);
}

function renderChartCanvas(id, draw) {
  setTimeout(() => {
    const canvas = document.getElementById(id);
    if (!canvas) return;
    const ratio = window.devicePixelRatio || 1;
    const width = canvas.clientWidth * ratio;
    const height = canvas.clientHeight * ratio;
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    ctx.scale(ratio, ratio);
    draw(ctx, canvas.clientWidth, canvas.clientHeight);
  }, 0);
}

function drawDonut(id, values, colors) {
  renderChartCanvas(id, (ctx, width, height) => {
    const total = values.reduce((sumValue, value) => sumValue + value, 0) || 1;
    const centerX = width * 0.45;
    const centerY = height * 0.5;
    const outer = Math.min(width, height) * 0.34;
    const inner = outer * 0.65;
    let start = -Math.PI / 2;
    ctx.clearRect(0, 0, width, height);
    values.forEach((value, index) => {
      const angle = (value / total) * Math.PI * 2;
      ctx.beginPath();
      ctx.lineWidth = outer - inner;
      ctx.strokeStyle = colors[index % colors.length];
      ctx.arc(centerX, centerY, (inner + outer) / 2, start, start + angle);
      ctx.stroke();
      start += angle;
    });
    ctx.beginPath();
    ctx.fillStyle = getComputedStyle(document.body).color;
    ctx.font = "800 22px Cairo";
    ctx.textAlign = "center";
    ctx.fillText(`${Math.round(total / 1000)}K`, centerX, centerY - 4);
    ctx.font = "600 12px Cairo";
    ctx.fillStyle = "rgba(148, 163, 184, 0.9)";
    ctx.fillText("إجمالي", centerX, centerY + 20);
  });
}

function drawBars(id, labels, values, colors) {
  renderChartCanvas(id, (ctx, width, height) => {
    ctx.clearRect(0, 0, width, height);
    const padding = 26;
    const chartWidth = width - padding * 2;
    const chartHeight = height - padding * 2;
    const barWidth = chartWidth / labels.length - 12;
    const max = Math.max(...values, 1);
    values.forEach((value, index) => {
      const x = padding + index * (barWidth + 12);
      const barHeight = (value / max) * chartHeight * 0.82;
      const y = height - padding - barHeight;
      const gradient = ctx.createLinearGradient(0, y, 0, height - padding);
      gradient.addColorStop(0, colors[index % colors.length]);
      gradient.addColorStop(1, "rgba(59, 130, 246, 0.18)");
      ctx.fillStyle = gradient;
      roundRect(ctx, x, y, barWidth, barHeight, 12);
      ctx.fill();
      ctx.fillStyle = "rgba(148, 163, 184, 0.95)";
      ctx.font = "700 11px Cairo";
      ctx.textAlign = "center";
      ctx.fillText(labels[index], x + barWidth / 2, height - 10);
      ctx.fillStyle = getComputedStyle(document.body).color;
      ctx.font = "700 12px Cairo";
      ctx.fillText(formatMoney(values[index]).replace(".00", ""), x + barWidth / 2, y - 6);
    });
  });
}

function drawLine(id, seriesA, seriesB) {
  renderChartCanvas(id, (ctx, width, height) => {
    ctx.clearRect(0, 0, width, height);
    const padding = 28;
    const chartW = width - padding * 2;
    const chartH = height - padding * 2;
    const max = Math.max(...seriesA, ...seriesB, 1);
    const min = Math.min(...seriesA, ...seriesB, 0);
    const xStep = chartW / (seriesA.length - 1 || 1);
    const yScale = chartH / (max - min || 1);
    const colors = ["#3b82f6", "#10b981"];
    [seriesA, seriesB].forEach((series, index) => {
      ctx.beginPath();
      series.forEach((value, i) => {
        const x = padding + i * xStep;
        const y = height - padding - (value - min) * yScale;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.strokeStyle = colors[index];
      ctx.lineWidth = 3;
      ctx.stroke();
    });
    seriesA.forEach((value, i) => {
      const x = padding + i * xStep;
      const y = height - padding - (value - min) * yScale;
      ctx.beginPath();
      ctx.fillStyle = "#3b82f6";
      ctx.arc(x, y, 3.8, 0, Math.PI * 2);
      ctx.fill();
    });
    seriesB.forEach((value, i) => {
      const x = padding + i * xStep;
      const y = height - padding - (value - min) * yScale;
      ctx.beginPath();
      ctx.fillStyle = "#10b981";
      ctx.arc(x, y, 3.8, 0, Math.PI * 2);
      ctx.fill();
    });
  });
}

function drawCircularScore(id, score) {
  renderChartCanvas(id, (ctx, width, height) => {
    ctx.clearRect(0, 0, width, height);
    const centerX = width / 2;
    const centerY = height / 2;
    const radius = Math.min(width, height) * 0.32;
    ctx.lineWidth = 16;
    ctx.strokeStyle = "rgba(148, 163, 184, 0.18)";
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = score >= 70 ? "#10b981" : score >= 50 ? "#f59e0b" : "#ef4444";
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, -Math.PI / 2, -Math.PI / 2 + (Math.PI * 2 * score) / 100);
    ctx.stroke();
    ctx.fillStyle = getComputedStyle(document.body).color;
    ctx.textAlign = "center";
    ctx.font = "800 28px Cairo";
    ctx.fillText(String(score), centerX, centerY + 8);
    ctx.font = "600 12px Cairo";
    ctx.fillStyle = "rgba(148, 163, 184, 0.9)";
    ctx.fillText("من 100", centerX, centerY + 28);
  });
}

function roundRect(ctx, x, y, w, h, r) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

function monthName(date) {
  return new Intl.DateTimeFormat("ar-AE", { month: "long", year: "numeric" }).format(date);
}

function weekdayNames() {
  return ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"];
}

function getMonthDays(date) {
  const year = date.getFullYear();
  const month = date.getMonth();
  const first = new Date(year, month, 1);
  const startDay = first.getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const days = [];
  for (let i = startDay - 1; i >= 0; i -= 1) {
    days.push(new Date(year, month, -i));
  }
  for (let day = 1; day <= daysInMonth; day += 1) {
    days.push(new Date(year, month, day));
  }
  while (days.length % 7 !== 0) {
    days.push(new Date(year, month + 1, days.length - (startDay + daysInMonth) + 1));
  }
  return days;
}

function eventsForDay(date) {
  const target = new Date(date);
  const key = target.toISOString().slice(0, 10);
  return mergeTransactions().filter((item) => item.date === key).concat((state.data.recurringTransactions || []).filter((item) => item.nextDate === key));
}

function renderDashboard() {
  const summary = financialSummary();
  const health = budgetHealth();
  const metrics = [
    {
      label: "الرصيد الحالي",
      value: formatMoney(summary.balance),
      sub: `${diffChip(summary.savingsRate)} مقارنة بالدخل`,
      delta: summary.savingsRate,
      accent: "trend-up"
    },
    {
      label: "إجمالي الإيرادات",
      value: formatMoney(summary.incomeTotal),
      sub: "إجمالي هذا الشهر",
      delta: 12.4,
      accent: "trend-up"
    },
    {
      label: "إجمالي المصروفات",
      value: formatMoney(summary.expenseTotal),
      sub: `${formatMoney(summary.fixedCommitments)} التزامات ثابتة`,
      delta: -8.9,
      accent: "trend-down"
    },
    {
      label: "إجمالي المدخرات",
      value: formatMoney(summary.savings),
      sub: `${health.score}/100 الدرجة المالية`,
      delta: summary.savingsRate,
      accent: "trend-up"
    }
  ];

  const budgets = generateBudgetPlan();
  const recommendations = smartRecommendations();
  const hero = `
    <div class="hero-card">
      <div class="hero-top">
        <div>
          <p class="hero-heading">ثروة - لوحة مالية عربية فاخرة</p>
          <div class="hero-balance">${formatMoney(summary.balance)}</div>
          <p class="hero-note">مراقبة دقيقة للدخل والمصروفات والميزانية والأهداف مع تصميم داكن أنيق وعناصر شفافة هادئة.</p>
        </div>
        <div class="trend-chip ${summary.savings >= 0 ? "trend-up" : "trend-down"}">${summary.savings >= 0 ? "تحسن إيجابي" : "مراجعة مطلوبة"}</div>
      </div>
      <div style="display:flex; gap:10px; margin-top:18px; flex-wrap:wrap;">
        <button class="btn btn-primary" data-add-expense>إضافة مصروف</button>
        <button class="btn btn-secondary" data-add-income>إضافة إيراد</button>
        <button class="btn btn-secondary" data-open-profile>الملف الشخصي</button>
      </div>
    </div>
    <div class="hero-side">
      <div class="glass-card">
        <div class="panel-head" style="margin:0 0 10px;">
          <div>
            <div class="panel-title" style="margin:0;">الدرجة المالية</div>
            <div class="panel-sub">تقييم فوري من 100</div>
          </div>
          <div class="chip ${health.score >= 70 ? "success" : health.score >= 50 ? "warn" : "danger"}">${health.band}</div>
        </div>
        <canvas id="score-chart" class="chart" height="240"></canvas>
      </div>
      <div class="glass-card">
        <div class="panel-title">تنبيه سريع</div>
        <div class="row-meta">الرصيد المتاح بعد المصروفات والالتزامات: ${formatMoney(summary.balance)}</div>
        <div style="margin-top:10px;" class="progress ${summary.savingsRate < 10 ? "danger" : summary.savingsRate < 20 ? "warn" : ""}"><span style="width:${clamp(summary.savingsRate * 4, 20, 100)}%"></span></div>
      </div>
    </div>
  `;

  const metricsHtml = metrics
    .map(
      (metric) => `
        <div class="metric-card">
          <div class="metric-header">
            <div>
              <div class="metric-label">${metric.label}</div>
              <div class="metric-value">${metric.value}</div>
              <div class="metric-sub">${metric.sub}</div>
            </div>
            <div class="trend-chip ${metric.accent}">${metric.delta >= 0 ? "▲" : "▼"} ${Math.abs(metric.delta).toFixed(1)}٪</div>
          </div>
          <div class="sparkline"></div>
        </div>`
    )
    .join("");

  return `
    <section class="section-panel">
      <div class="hero-grid">${hero}</div>
    </section>
    <section class="metrics-grid">${metricsHtml}</section>
    <section class="content-grid">
      <div class="stack">
        <div class="section-panel">
          <div class="panel-head">
            <div>
              <h2 class="panel-title">الميزانية الذكية</h2>
              <p class="panel-sub">اقتراحات ديناميكية تتكيف مع الالتزامات الثابتة والادخار.</p>
            </div>
            <button class="btn btn-secondary" data-add-budget>إضافة ميزانية</button>
          </div>
          <div class="budget-list">
            ${budgets
              .map((item) => {
                const progress = clamp((getBudgetSpent(item.label) / Math.max(item.amount, 1)) * 100, 0, 100);
                const progressClass = progress > 85 ? "danger" : progress > 70 ? "warn" : "";
                return `
                  <div class="row-card">
                    <div class="row-top">
                      <div class="row-main">
                        <div class="row-title">${item.label}</div>
                        <div class="row-meta">الحد المقترح ${formatMoney(item.amount)} | المتبقي ${formatMoney(item.remaining)}</div>
                      </div>
                      <div class="chip ${progressClass === "danger" ? "danger" : progressClass === "warn" ? "warn" : "success"}">${formatPercent(progress)}</div>
                    </div>
                    <div class="progress ${progressClass}"><span style="width:${progress}%"></span></div>
                  </div>
                `;
              })
              .join("")}
          </div>
        </div>
        <div class="section-panel">
          <div class="panel-head">
            <div>
              <h2 class="panel-title">التوصيات الذكية</h2>
              <p class="panel-sub">نصائح شخصية بالعربية حسب بياناتك الحالية.</p>
            </div>
          </div>
          <div class="grid-2">
            ${recommendations.map((item) => `<div class="row-card">${item}</div>`).join("")}
          </div>
        </div>
        <div class="section-panel chart-card">
          <div class="panel-head">
            <div>
              <h2 class="panel-title">المعاملات الأخيرة</h2>
              <p class="panel-sub">دخول وخروج الأموال بترتيب زمني</p>
            </div>
            <span class="chip">${mergeTransactions().length} حركة</span>
          </div>
          <table class="table">
            <thead>
              <tr>
                <th>الوصف</th>
                <th>الفئة</th>
                <th>التاريخ</th>
                <th>المبلغ</th>
              </tr>
            </thead>
            <tbody>
              ${mergeTransactions()
                .slice(0, 6)
                .map(
                  (item) => `
                    <tr>
                      <td>${item.title}</td>
                      <td>${item.category}</td>
                      <td>${arabicDate(item.date)}</td>
                      <td>${formatMoney(item.amount)}</td>
                    </tr>`
                )
                .join("")}
            </tbody>
          </table>
        </div>
      </div>
      <div class="stack">
        <div class="section-panel">
          <div class="panel-head">
            <div>
              <h2 class="panel-title">المساعد المالي</h2>
              <p class="panel-sub">اسأل بالعربية فقط عن الشراء والادخار والميزانية.</p>
            </div>
          </div>
          <div class="assistant-box">
            <div id="assistant-thread" class="assistant-thread">
              ${state.assistantMessages.map((message) => `<div class="message ${message.role}">${message.text}</div>`).join("")}
            </div>
            <form id="assistant-form" class="assistant-form">
              <input class="input" name="assistant-message" placeholder="اكتب سؤالك هنا..." />
              <button class="btn btn-primary" type="submit">إرسال</button>
            </form>
          </div>
        </div>
        <div class="section-panel">
          <div class="panel-head">
            <div>
              <h2 class="panel-title">الإشعارات</h2>
              <p class="panel-sub">تنبيهات مستحقة وإدارة سريعة</p>
            </div>
            <button class="btn btn-secondary" data-route="notifications">عرض الكل</button>
          </div>
          <div class="notification-list">
            ${(state.data.notifications || [])
              .slice(0, 3)
              .map(
                (item) => `
                  <div class="row-card">
                    <div class="row-top">
                      <div class="row-main">
                        <div class="row-title">${item.title}</div>
                        <div class="row-meta">${item.message}</div>
                      </div>
                      <span class="chip ${item.type === "success" ? "success" : item.type === "warn" ? "warn" : "danger"}">${item.read ? "مقروء" : "جديد"}</span>
                    </div>
                  </div>`
              )
              .join("")}
          </div>
        </div>
        <div class="section-panel">
          <div class="panel-head">
            <div>
              <h2 class="panel-title">الالتزامات المتكررة</h2>
              <p class="panel-sub">الإيجار، الرواتب، الاشتراكات، والفواتير</p>
            </div>
            <button class="btn btn-secondary" data-add-recurring>إضافة تكرار</button>
          </div>
          <div class="recurring-list">
            ${(state.data.recurringTransactions || [])
              .slice(0, 3)
              .map(
                (item) => `
                  <div class="row-card">
                    <div class="row-top">
                      <div class="row-main">
                        <div class="row-title">${item.title}</div>
                        <div class="row-meta">${item.cycle} - القادم ${arabicDate(item.nextDate)} - ${formatMoney(item.amount)}</div>
                      </div>
                      <span class="chip ${item.status === "active" ? "success" : "warn"}">${item.status === "active" ? "نشط" : "متوقف"}</span>
                    </div>
                  </div>`
              )
              .join("")}
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderIncome() {
  const incomeList = (state.data.income || [])
    .filter((item) => !state.search || `${item.title} ${item.category} ${item.notes}`.includes(state.search))
    .map(
      (item) => `
        <div class="row-card">
          <div class="row-top">
            <div class="row-main">
              <div class="row-title">${item.title}</div>
              <div class="row-meta">${item.category} · ${arabicDate(item.date)} · ${item.recurring ? "متكرر" : "غير متكرر"}</div>
            </div>
            <div class="table-actions">
              <button class="btn btn-secondary" data-edit-income="${item.id}">تعديل</button>
              <button class="btn btn-danger" data-delete-income="${item.id}">حذف</button>
            </div>
          </div>
          <div class="row-top">
            <span class="chip success">${formatMoney(item.amount)}</span>
            <span class="chip">${item.notes || "بدون ملاحظات"}</span>
          </div>
        </div>`
    )
    .join("");

  return `
    <section class="section-panel">
      <div class="panel-head">
        <div>
          <h2 class="panel-title">الإيرادات</h2>
          <p class="panel-sub">إدارة الراتب والعمل الحر والمكافآت والاستثمارات</p>
        </div>
        <button class="btn btn-primary" data-add-income>إضافة إيراد</button>
      </div>
      <div class="filters">
        <span class="chip">استخدم البحث العلوي للتصفية</span>
        <button class="btn btn-secondary" data-filter-reset>إعادة الضبط</button>
        <span class="chip">${formatMoney(financialSummary().incomeTotal)}</span>
        <span class="chip success">${(state.data.income || []).length} عنصر</span>
      </div>
      <div class="income-list" style="margin-top:18px;">
        ${incomeList || `<div class="empty-state">لا توجد إيرادات بعد</div>`}
      </div>
    </section>
  `;
}

function renderExpenses() {
  const filtered = (state.data.expenses || []).filter((item) => {
    const textMatch = !state.search || `${item.description} ${item.category}`.includes(state.search);
    const categoryMatch = state.filters.category === "الكل" || item.category === state.filters.category;
    const amountMatch = !state.filters.amount || Number(item.amount) <= Number(state.filters.amount);
    const fromMatch = !state.filters.fromDate || item.date >= state.filters.fromDate;
    const toMatch = !state.filters.toDate || item.date <= state.filters.toDate;
    return textMatch && categoryMatch && amountMatch && fromMatch && toMatch;
  });

  return `
    <section class="section-panel">
      <div class="panel-head">
        <div>
          <h2 class="panel-title">المصروفات</h2>
          <p class="panel-sub">بحث، فلترة، وإرفاق صور للمصروفات</p>
        </div>
        <button class="btn btn-primary" data-add-expense>إضافة مصروف</button>
      </div>
      <div class="filters" id="expense-filters">
        <span class="chip">استخدم البحث العلوي للتصفية</span>
        <select class="select" name="category">
          <option ${state.filters.category === "الكل" ? "selected" : ""}>الكل</option>
          ${categories.expense.map((item) => `<option ${state.filters.category === item ? "selected" : ""}>${item}</option>`).join("")}
        </select>
        <input class="input" name="amount" type="number" min="0" placeholder="الحد الأقصى للمبلغ" value="${state.filters.amount}" />
        <div class="form-actions">
          <input class="input" name="fromDate" type="date" value="${state.filters.fromDate}" />
          <input class="input" name="toDate" type="date" value="${state.filters.toDate}" />
        </div>
      </div>
      <div class="notification-list" style="margin-top:18px;">
        ${filtered
          .map(
            (item) => `
              <div class="row-card">
                <div class="row-top">
                  <div class="row-main">
                    <div class="row-title">${item.category}</div>
                    <div class="row-meta">${arabicDate(item.date)} · ${item.recurring ? "متكرر" : "لمرة واحدة"}</div>
                  </div>
                  <div class="table-actions">
                    <button class="btn btn-secondary" data-edit-expense="${item.id}">تعديل</button>
                    <button class="btn btn-danger" data-delete-expense="${item.id}">حذف</button>
                  </div>
                </div>
                <div class="row-top">
                  <span class="chip danger">${formatMoney(item.amount)}</span>
                  <span class="chip">${item.description || "بدون وصف"}</span>
                </div>
                ${item.attachmentUrl ? `<img src="${item.attachmentUrl}" alt="مرفق المصروف" style="max-width:120px; border-radius:14px; border:1px solid var(--line);" />` : ""}
              </div>`
          )
          .join("") || `<div class="empty-state">لا توجد مصروفات مطابقة للفلاتر</div>`}
      </div>
    </section>
  `;
}

function renderBudget() {
  const plan = generateBudgetPlan();
  return `
    <section class="section-panel">
      <div class="panel-head">
        <div>
          <h2 class="panel-title">الميزانية والتخطيط</h2>
          <p class="panel-sub">أدخل الراتب والالتزامات الثابتة لتحصل على توزيع ذكي تلقائي.</p>
        </div>
        <button class="btn btn-primary" data-add-budget>إضافة ميزانية</button>
      </div>
      <div class="grid-2">
        <div class="row-card">
          <div class="row-title">الخلية الذكية للميزانية</div>
          <div class="row-meta">توزيع تلقائي بناءً على الدخل والالتزامات</div>
          <div class="budget-list" style="margin-top:12px;">
            ${plan
              .slice(0, 5)
              .map(
                (item) => `
                  <div>
                    <div class="row-top">
                      <span class="row-main">
                        <span class="row-title">${item.label}</span>
                        <span class="row-meta">${formatPercent(item.percent)} - المتبقي ${formatMoney(item.remaining)}</span>
                      </span>
                      <span class="chip">${formatMoney(item.amount)}</span>
                    </div>
                    <div class="progress ${item.remaining < 0 ? "danger" : item.remaining < item.amount * 0.2 ? "warn" : ""}"><span style="width:${clamp(100 - (item.remaining / Math.max(item.amount, 1)) * 100, 0, 100)}%"></span></div>
                  </div>`
              )
              .join("")}
          </div>
        </div>
        <div class="row-card">
          <div class="row-title">مؤشر التقدم</div>
          <div class="row-meta">الميزانية الحالية مقارنة بالمصروفات الفعلية</div>
          <canvas id="budget-donut" class="chart" height="240"></canvas>
        </div>
      </div>
      <div class="notification-list" style="margin-top:18px;">
        ${(state.data.budgets || [])
          .map(
            (item) => {
              const progress = clamp((item.spent / Math.max(item.limit, 1)) * 100, 0, 100);
              const progressClass = progress > 85 ? "danger" : progress > 70 ? "warn" : "";
              return `
                <div class="row-card">
                  <div class="row-top">
                    <div class="row-main">
                      <div class="row-title">${item.category}</div>
                      <div class="row-meta">الحد ${formatMoney(item.limit)} · المصروف ${formatMoney(item.spent)} · المتبقي ${formatMoney(Math.max(item.limit - item.spent, 0))}</div>
                    </div>
                    <div class="table-actions">
                      <button class="btn btn-secondary" data-edit-budget="${item.id}">تعديل</button>
                      <button class="btn btn-danger" data-delete-budget="${item.id}">حذف</button>
                    </div>
                  </div>
                  <div class="progress ${progressClass}"><span style="width:${progress}%"></span></div>
                </div>`;
            }
          )
          .join("")}
      </div>
    </section>
  `;
}

function renderGoals() {
  return `
    <section class="section-panel">
      <div class="panel-head">
        <div>
          <h2 class="panel-title">الأهداف المالية</h2>
          <p class="panel-sub">صندوق الطوارئ، السفر، الزواج، السيارة، والهدف المخصص</p>
        </div>
        <button class="btn btn-primary" data-add-goal>إضافة هدف</button>
      </div>
      <div class="grid-2">
        ${(state.data.savingGoals || [])
          .map(
            (item) => {
              const progress = clamp((item.currentAmount / Math.max(item.targetAmount, 1)) * 100, 0, 100);
              return `
                <div class="row-card">
                  <div class="row-top">
                    <div class="row-main">
                      <div class="row-title">${item.title}</div>
                      <div class="row-meta">${arabicDate(item.deadline)} · ${item.notes || "بدون ملاحظات"}</div>
                    </div>
                    <div class="table-actions">
                      <button class="btn btn-secondary" data-edit-goal="${item.id}">تعديل</button>
                      <button class="btn btn-danger" data-delete-goal="${item.id}">حذف</button>
                    </div>
                  </div>
                  <div class="row-top">
                    <span class="chip success">${formatMoney(item.currentAmount)}</span>
                    <span class="chip">${formatMoney(item.targetAmount)}</span>
                  </div>
                  <div class="progress ${progress > 85 ? "warn" : ""}"><span style="width:${progress}%"></span></div>
                </div>`;
            }
          )
          .join("")}
      </div>
    </section>
  `;
}

function renderRecurring() {
  return `
    <section class="section-panel">
      <div class="panel-head">
        <div>
          <h2 class="panel-title">المعاملات المتكررة</h2>
          <p class="panel-sub">إدارة الرواتب والفواتير والاشتراكات والالتزامات الشهرية</p>
        </div>
        <button class="btn btn-primary" data-add-recurring>إضافة معاملة</button>
      </div>
      <div class="recurring-list">
        ${(state.data.recurringTransactions || [])
          .map(
            (item) => `
              <div class="row-card">
                <div class="row-top">
                  <div class="row-main">
                    <div class="row-title">${item.title}</div>
                    <div class="row-meta">${item.cycle} · القادم ${arabicDate(item.nextDate)} · ${item.category}</div>
                  </div>
                  <div class="table-actions">
                    <button class="btn btn-secondary" data-toggle-recurring="${item.id}">${item.status === "active" ? "إيقاف" : "استئناف"}</button>
                    <button class="btn btn-secondary" data-edit-recurring="${item.id}">تعديل</button>
                    <button class="btn btn-danger" data-delete-recurring="${item.id}">حذف</button>
                  </div>
                </div>
                <div class="row-top">
                  <span class="chip ${item.status === "active" ? "success" : "warn"}">${item.status === "active" ? "نشط" : "متوقف"}</span>
                  <span class="chip">${formatMoney(item.amount)}</span>
                </div>
              </div>`
          )
          .join("")}
      </div>
    </section>
  `;
}

function renderAnalytics() {
  const expenseByCategory = categories.expense.map((category) => sum((state.data.expenses || []).filter((item) => item.category === category), (item) => item.amount));
  const incomeLabels = (state.data.income || []).map((item) => item.category);
  const incomeValues = (state.data.income || []).map((item) => item.amount);
  const monthSeriesExpense = [3600, 2900, 4200, 3500, 4700, financialSummary().expenseTotal];
  const monthSeriesIncome = [14500, 16000, 14900, 17300, 16800, financialSummary().incomeTotal];

  return `
    <section class="section-panel">
      <div class="panel-head">
        <div>
          <h2 class="panel-title">التحليلات</h2>
          <p class="panel-sub">رسوم دائرية وأعمدة وخطوط لمراقبة الاتجاهات</p>
        </div>
      </div>
      <div class="grid-2">
        <div class="row-card">
          <div class="row-title">المصروفات حسب الفئة</div>
          <canvas id="donut-expenses" class="chart" height="250"></canvas>
        </div>
        <div class="row-card">
          <div class="row-title">الإيرادات مقابل المصروفات</div>
          <canvas id="bar-income" class="chart" height="250"></canvas>
        </div>
      </div>
      <div class="grid-2" style="margin-top:18px;">
        <div class="row-card">
          <div class="row-title">الاتجاه الشهري</div>
          <canvas id="line-months" class="chart" height="250"></canvas>
        </div>
        <div class="row-card">
          <div class="row-title">الادخار والنمو الصافي</div>
          <canvas id="line-growth" class="chart" height="250"></canvas>
        </div>
      </div>
    </section>
  `;
}

function renderCalendar() {
  const days = getMonthDays(state.calendarDate);
  const monthLabel = monthName(state.calendarDate);
  const value = `${state.calendarDate.getFullYear()}-${String(state.calendarDate.getMonth() + 1).padStart(2, "0")}`;
  const selectedEvents = state.selectedDay ? eventsForDay(state.selectedDay) : [];

  return `
    <section class="section-panel">
      <div class="panel-head">
        <div>
          <h2 class="panel-title">التقويم</h2>
          <p class="panel-sub">تتبع الرواتب والفواتير والمصروفات عبر أيام الشهر</p>
        </div>
        <input id="calendar-month" class="input" type="month" value="${value}" style="max-width:220px;" />
      </div>
      <div class="calendar-grid">
        <div class="calendar-weekdays">
          ${weekdayNames().map((day) => `<span>${day}</span>`).join("")}
        </div>
        <div class="calendar-days">
          ${days
            .map((day) => {
              const isOther = day.getMonth() !== state.calendarDate.getMonth();
              const dayKey = day.toISOString().slice(0, 10);
              const events = eventsForDay(day);
              const isActive = state.selectedDay === dayKey;
              return `
                <button class="day-cell ${isOther ? "other" : ""} ${isActive ? "active" : ""}" data-update-day="${dayKey}">
                  <div class="day-top"><span>${day.getDate()}</span><span class="chip">${events.length}</span></div>
                  <div class="event-dots">
                    ${events.slice(0, 4).map((event) => `<span class="event-dot ${event.type === "income" ? "green" : event.type === "expense" ? "red" : "amber"}"></span>`).join("")}
                  </div>
                </button>`;
            })
            .join("")}
        </div>
      </div>
      <div class="section-panel" style="margin-top:18px;">
        <div class="panel-head">
          <div>
            <h3 class="panel-title">أحداث اليوم ${state.selectedDay ? arabicDate(state.selectedDay) : monthLabel}</h3>
            <p class="panel-sub">انقر على أي يوم لرؤية المعاملات المرتبطة به</p>
          </div>
        </div>
        <div class="notification-list">
          ${selectedEvents.length
            ? selectedEvents.map((event) => `<div class="row-card"><div class="row-top"><div class="row-main"><div class="row-title">${event.title || event.category}</div><div class="row-meta">${event.type === "income" ? "إيراد" : event.type === "expense" ? "مصروف" : "متكرر"} · ${event.category || ""}</div></div><span class="chip">${formatMoney(event.amount || 0)}</span></div></div>`).join("")
            : `<div class="empty-state">لا توجد أحداث في هذا اليوم</div>`}
        </div>
      </div>
    </section>
  `;
}

function renderNotifications() {
  return `
    <section class="section-panel">
      <div class="panel-head">
        <div>
          <h2 class="panel-title">الإشعارات</h2>
          <p class="panel-sub">تنبيهات الميزانية والادخار والمعاملات المتكررة</p>
        </div>
      </div>
      <div class="notification-list">
        ${(state.data.notifications || [])
          .map(
            (item) => `
              <div class="row-card">
                <div class="row-top">
                  <div class="row-main">
                    <div class="row-title">${item.title}</div>
                    <div class="row-meta">${item.message}</div>
                  </div>
                  <div class="table-actions">
                    <button class="btn btn-secondary" data-notification-action="read" data-id="${item.id}">${item.read ? "تمت القراءة" : "تمييز كمقروء"}</button>
                    <button class="btn btn-danger" data-notification-action="delete" data-id="${item.id}">حذف</button>
                  </div>
                </div>
                <div class="row-top">
                  <span class="chip ${item.type === "success" ? "success" : item.type === "warn" ? "warn" : "danger"}">${item.read ? "مقروء" : "جديد"}</span>
                  <span class="chip">${arabicDate(item.createdAt)}</span>
                </div>
              </div>`
          )
          .join("")}
      </div>
    </section>
  `;
}

function renderSettings() {
  return `
    <section class="section-panel">
      <div class="panel-head">
        <div>
          <h2 class="panel-title">الإعدادات</h2>
          <p class="panel-sub">العملة، المظهر، التصدير، الاستيراد، والحذف الكامل</p>
        </div>
      </div>
      <form id="settings-form" class="stack">
        <div class="form-grid three">
          <div>
            <label class="helper-text">العملة</label>
            <select class="select" name="currency">
              ${categories.currencies.map((item) => `<option value="${item}" ${state.currency === item ? "selected" : ""}>${item}</option>`).join("")}
            </select>
          </div>
          <div>
            <label class="helper-text">المظهر</label>
            <select class="select" name="theme">
              <option value="dark" ${state.theme === "dark" ? "selected" : ""}>داكن</option>
              <option value="light" ${state.theme === "light" ? "selected" : ""}>فاتح</option>
            </select>
          </div>
          <div>
            <label class="helper-text">يوم الراتب</label>
            <input class="input" name="salaryDay" value="${state.data.settings?.salaryDay || "01"}" />
          </div>
          <div>
            <label class="helper-text">هدف الادخار الشهري</label>
            <input class="input" name="savingsGoalRate" type="number" min="0" max="100" value="${state.data.settings?.savingsGoalRate ?? 15}" />
          </div>
          <div>
            <label class="helper-text">هدف الطوارئ</label>
            <input class="input" name="emergencyGoalRate" type="number" min="0" max="100" value="${state.data.settings?.emergencyGoalRate ?? 5}" />
          </div>
        </div>
        <div class="form-actions">
          <button class="btn btn-primary" type="submit">حفظ الإعدادات</button>
          <button class="btn btn-secondary" type="button" data-export-csv>تصدير CSV</button>
          <button class="btn btn-secondary" type="button" data-export-pdf>تصدير PDF</button>
        </div>
      </form>
      <div class="grid-2" style="margin-top:18px;">
        <div class="row-card">
          <div class="row-title">استيراد نسخة احتياطية</div>
          <div class="row-meta">يمكنك رفع ملف نسخة احتياطية لإعادة تحميل البيانات المحلية أو بيانات العرض.</div>
          <input id="import-input" class="input" type="file" accept=".json,application/json" style="margin-top:12px;" />
        </div>
        <div class="row-card">
          <div class="row-title">حذف جميع البيانات</div>
          <div class="row-meta">احذف كل السجلات المرتبطة بالحساب الحالي.</div>
          <div style="margin-top:12px;" class="form-actions">
            <button class="btn btn-danger" type="button" data-delete-all>حذف الكل</button>
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderProfile() {
  const userName = state.data.user?.displayName || state.authUser?.displayName || "مستخدم";
  return `
    <section class="section-panel">
      <div class="panel-head">
        <div>
          <h2 class="panel-title">الملف الشخصي</h2>
          <p class="panel-sub">عرض سريع لبيانات الحساب والإعدادات الأساسية</p>
        </div>
        <button class="btn btn-primary" data-open-profile>تعديل الملف الشخصي</button>
      </div>
      <div class="profile-grid">
        <div class="profile-card">
          <div class="avatar">${userName.slice(0, 1)}</div>
          <div class="row-title">${userName}</div>
          <div class="helper-text">${state.authUser?.email || ""}</div>
          <div style="margin-top:16px;" class="grid-2">
            <div class="mini-stat">
              <div class="label">العملة</div>
              <div class="value">${state.currency}</div>
            </div>
            <div class="mini-stat">
              <div class="label">درجة الصحة</div>
              <div class="value">${budgetHealth().score}/100</div>
            </div>
          </div>
        </div>
        <div class="profile-card">
          <div class="row-title">ملخص الحساب</div>
          <div class="grid-2" style="margin-top:14px;">
            <div class="row-card"><div class="row-meta">إجمالي الإيرادات</div><div class="row-title">${formatMoney(financialSummary().incomeTotal)}</div></div>
            <div class="row-card"><div class="row-meta">إجمالي المصروفات</div><div class="row-title">${formatMoney(financialSummary().expenseTotal)}</div></div>
            <div class="row-card"><div class="row-meta">المدخرات</div><div class="row-title">${formatMoney(financialSummary().savings)}</div></div>
            <div class="row-card"><div class="row-meta">التزامات متكررة</div><div class="row-title">${formatMoney(financialSummary().recurringCosts)}</div></div>
          </div>
          <div class="helper-text" style="margin-top:14px;">الحساب خاص ولا يسمح بإنشاء حسابات جديدة أو تسجيل اجتماعي.</div>
        </div>
      </div>
    </section>
  `;
}

function renderLogin() {
  return `
    <div class="app-shell" style="grid-template-columns: 1fr; place-items:center; padding:24px;">
      <section class="section-panel" style="width:min(540px, 100%);">
        <div class="brand" style="margin-bottom:20px;">
          <div class="brand-mark"></div>
          <div>
            <h1 class="brand-title">ثروة</h1>
            <p class="brand-subtitle">منصة مالية شخصية عربية خاصة</p>
          </div>
        </div>
        <div class="hero-card" style="margin-bottom:18px;">
          <p class="hero-heading">تسجيل الدخول</p>
          <div class="panel-title" style="margin-top:6px;">لوحة مالية خاصة للعالم العربي</div>
          <p class="hero-note">ادخل باستخدام البريد الإلكتروني وكلمة المرور لحساب تم إنشاؤه يدويًا داخل Firebase Authentication.</p>
        </div>
        <form id="login-form" class="stack">
          <div><label class="helper-text">البريد الإلكتروني</label><input class="input" name="email" type="email" required placeholder="example@domain.com" /></div>
          <div><label class="helper-text">كلمة المرور</label><input class="input" name="password" type="password" required placeholder="••••••••" /></div>
          <div class="form-actions">
            <button class="btn btn-primary" type="submit">تسجيل الدخول</button>
            <button class="btn btn-secondary" type="button" data-open-reset>نسيت كلمة المرور؟</button>
          </div>
        </form>
        <div class="helper-text" style="margin-top:16px;">لا يوجد إنشاء حساب أو تسجيل اجتماعي. الحسابات تُدار يدويًا فقط داخل Firebase Authentication.</div>
      </section>
    </div>
  `;
}

function renderDrawer() {
  const unread = (state.data.notifications || []).filter((item) => !item.read).length;
  const summary = financialSummary();
  return `
    <div class="brand" style="margin-bottom:16px;">
      <div class="brand-mark"></div>
      <div>
        <h1 class="brand-title">ثروة</h1>
        <p class="brand-subtitle">لوحة مالية عربية خاصة</p>
      </div>
      <button class="btn btn-secondary" data-close-drawer style="margin-inline-start:auto;">إغلاق</button>
    </div>
    <div class="nav-group">
      ${sections
        .map(
          ([key, label]) => `
            <button class="nav-item ${state.route === key ? "active" : ""}" data-route="${key}">
              <span class="nav-label">${label}</span>
              <span class="nav-pill">${key === "notifications" ? unread : key === "dashboard" ? "جديد" : "›"}</span>
            </button>`
        )
        .join("")}
    </div>
    <div class="sidebar-footer">
      <div class="mini-stat">
        <div class="label">الرصيد الحالي</div>
        <div class="value">${formatMoney(summary.balance)}</div>
      </div>
      <div class="mini-stat">
        <div class="label">العملة</div>
        <div class="value">${state.currency}</div>
      </div>
      <button class="btn btn-secondary" data-signout>تسجيل الخروج</button>
    </div>
  `;
}

function renderAppShell(content) {
  const summary = financialSummary();
  const unread = (state.data.notifications || []).filter((item) => !item.read).length;
  return `
    <div class="app-shell">
      <aside class="sidebar">
        <div class="brand">
          <div class="brand-mark"></div>
          <div>
            <h1 class="brand-title">ثروة</h1>
            <p class="brand-subtitle">منصة مالية شخصية عربية خاصة</p>
          </div>
        </div>
        <div class="nav-group">
          ${sections
            .map(
              ([key, label]) => `
                <button class="nav-item ${state.route === key ? "active" : ""}" data-route="${key}">
                  <span class="nav-label">${label}</span>
                  <span class="nav-pill">${key === "notifications" ? unread : key === "dashboard" ? "جديد" : "›"}</span>
                </button>`
            )
            .join("")}
        </div>
        <div class="sidebar-footer">
          <div class="mini-stat">
            <div class="label">الرصيد الحالي</div>
            <div class="value">${formatMoney(summary.balance)}</div>
          </div>
          <div class="mini-stat">
            <div class="label">العملة</div>
            <div class="value">${state.currency}</div>
          </div>
          <button class="btn btn-secondary" data-signout>تسجيل الخروج</button>
        </div>
      </aside>
      <main class="main">
        <header class="topbar">
          <div class="topbar-info">
            <h2 class="topbar-title">${sections.find(([key]) => key === state.route)?.[1] || "لوحة التحكم"}</h2>
            <p class="topbar-subtitle">${state.authUser?.email || "لم يتم تسجيل الدخول"}</p>
          </div>
          <div class="topbar-actions">
            <input id="search-input" class="search" placeholder="ابحث..." value="${state.search}" />
            <button class="btn btn-secondary" data-theme="${state.theme === "dark" ? "light" : "dark"}">${state.theme === "dark" ? "الوضع الفاتح" : "الوضع الداكن"}</button>
            <button class="btn btn-secondary" data-toggle-drawer>القائمة</button>
            <button class="btn btn-primary" data-open-profile>الملف الشخصي</button>
          </div>
        </header>
        ${content}
      </main>
    </div>
    <div id="drawer-backdrop" class="backdrop"></div>
    <aside id="drawer" class="drawer">${renderDrawer()}</aside>
  `;
}

function renderCharts(route) {
  if (route === "dashboard") {
    drawCircularScore("score-chart", budgetHealth().score);
  }
  if (route === "budget") {
    const totalLimit = sum(state.data.budgets || [], (item) => item.limit);
    const totalSpent = sum(state.data.budgets || [], (item) => item.spent);
    drawDonut("budget-donut", [totalSpent, Math.max(totalLimit - totalSpent, 0)], ["#3b82f6", "#10b981"]);
  }
  if (route === "analytics") {
    const expenseByCategory = categories.expense.map((category) => sum((state.data.expenses || []).filter((item) => item.category === category), (item) => item.amount));
    const incomeByCategory = categories.income.map((category) => sum((state.data.income || []).filter((item) => item.category === category), (item) => item.amount));
    drawDonut("donut-expenses", expenseByCategory, ["#3b82f6", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6", "#14b8a6", "#f472b6", "#84cc16", "#06b6d4", "#94a3b8"]);
    drawBars("bar-income", categories.income, incomeByCategory, ["#3b82f6", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6"]);
    const expenseSeries = [3600, 2900, 4200, 3500, 4700, financialSummary().expenseTotal];
    const incomeSeries = [14500, 16000, 14900, 17300, 16800, financialSummary().incomeTotal];
    drawLine("line-months", incomeSeries, expenseSeries);
    const savingsSeries = [2400, 2600, 2900, 3200, 3500, financialSummary().savings];
    const netSeries = [20000, 21000, 22500, 23100, 24400, financialSummary().incomeTotal - financialSummary().expenseTotal + 30000];
    drawLine("line-growth", savingsSeries, netSeries);
  }
}

function render() {
  applyThemeClass();
  if (!state.authUser) {
    app.innerHTML = renderLogin();
    bindAppEvents(app);
    modalRoot.innerHTML = "";
    overlayRoot.innerHTML = "";
    return;
  }

  const content = (() => {
    if (state.route === "dashboard") return renderDashboard();
    if (state.route === "income") return renderIncome();
    if (state.route === "expenses") return renderExpenses();
    if (state.route === "budget") return renderBudget();
    if (state.route === "goals") return renderGoals();
    if (state.route === "recurring") return renderRecurring();
    if (state.route === "analytics") return renderAnalytics();
    if (state.route === "calendar") return renderCalendar();
    if (state.route === "notifications") return renderNotifications();
    if (state.route === "settings") return renderSettings();
    if (state.route === "profile") return renderProfile();
    return renderDashboard();
  })();

  app.innerHTML = renderAppShell(content);
  bindAppEvents(app);
  renderCharts(state.route);
}

function applyThemeClass() {
  document.body.classList.toggle("light", state.theme === "light");
}

function boot() {
  applyStoredState();
  initFirebase();
  authListener();
  document.body.classList.toggle("light", state.theme === "light");
  render();
}

boot();
