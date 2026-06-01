// Load expenses from Local Storage
let expenses = JSON.parse(localStorage.getItem("expenses")) || [];
// DOM Elements
const form = document.getElementById("expense-form");
const expenseList = document.getElementById("expense-list");
const totalEl = document.getElementById("total");
const filterCategory = document.getElementById("filter-category");

// Render All Expenses
function renderExpenses() {
    expenseList.innerHTML = "";
    let total = 0;
 // Filter expenses based on selected category
    let filtered = expenses.filter(exp => {
        if (filterCategory.value === "All") return true;
        return exp.category === filterCategory.value;
    });
// Create expense cards dynamically
    filtered.forEach((exp, index) => {
        total += exp.amount;

        const li = document.createElement("li");
        li.className = "expense-item";
        li.innerHTML = `
            <span>${exp.title} (₹${exp.amount}) — ${exp.category} — ${exp.date}</span>
            <button class="delete-btn" onclick="deleteExpense(${index})">X</button>
        `;
        expenseList.appendChild(li);
    });
 // Update total amount
    totalEl.textContent = total;
}

// Add Expense
form.addEventListener("submit", e => {
    e.preventDefault();

    const expense = {
        title: document.getElementById("title").value,
        amount: Number(document.getElementById("amount").value),
        category: document.getElementById("category").value,
        date: document.getElementById("date").value
    };

    expenses.push(expense);
    localStorage.setItem("expenses", JSON.stringify(expenses));

    form.reset();
    renderExpenses();
});

// Delete Expense
function deleteExpense(index) {
    expenses.splice(index, 1);
    localStorage.setItem("expenses", JSON.stringify(expenses));
    renderExpenses();
}

// Filter
filterCategory.addEventListener("change", renderExpenses);

// INITIAL RENDER
renderExpenses();

/* --------------------
    DARK MODE TOGGLE
-------------------- */

const toggleBtn = document.getElementById("theme-toggle");

toggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        toggleBtn.textContent = "☀️ Light Mode";
        localStorage.setItem("theme", "dark");
    } else {
        toggleBtn.textContent = "🌙 Dark Mode";
        localStorage.setItem("theme", "light");
    }
});

// Load saved theme
if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
    toggleBtn.textContent = "☀️ Light Mode";
}
