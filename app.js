var budget = 0;
var expenses = [];

function loadFromStorage() {
    var savedBudget = localStorage.getItem('budget');
    if (savedBudget !== null) {
        budget = parseFloat(savedBudget);
    }

    var savedExpenses = localStorage.getItem('expenses');
    if (savedExpenses !== null) {
        expenses = JSON.parse(savedExpenses);
    }
}

function saveToStorage() {
    localStorage.setItem('budget', budget);
    localStorage.setItem('expenses', JSON.stringify(expenses));
}

function render() {
    var total = 0;
    for (var i = 0; i < expenses.length; i++) {
        total += expenses[i].cost;
    }
    var remaining = budget - total;

    // Summary bar update karo
    document.getElementById('totalBudgetDisplay').innerHTML = budget;
    document.getElementById('totalExpensesDisplay').innerHTML = total;
    document.getElementById('balanceDisplay').innerHTML = remaining;

    // Count badge update karo
    document.getElementById('countBadge').innerHTML = expenses.length + ' items';

    // Expense list update karo
    var expenseList = document.getElementById('expenseList');

    if (expenses.length === 0) {
        expenseList.innerHTML = '<div class="empty-state"><span class="big-icon">📭</span> No expenses yet. Add one above!</div>';
    }else {
        var html = '';
        for (var i = 0; i < expenses.length; i++) {
            html += '<div class="expense-item">';
            html += '<span class="expense-name">' + expenses[i].title + '</span>';
            html += '<span class="expense-amount">' + expenses[i].cost + '</span>';
            html += '<div class="expense-actions">';
            html += '<button class="btn-edit" onclick="openEdit(' + i + ')">✏️</button>';
            html += '<button class="btn-danger" onclick="deleteExpense(' + i + ')">🗑️</button>';
            html += '</div>';
            html += '</div>';
        }
    expenseList.innerHTML = html;
    }
}

function setBudget() {
    var budgetInput = document.getElementById('budgetInput');
    var budgetAlert = document.getElementById('budgetAlert');
    var budgetValue = parseFloat(budgetInput.value);

    if (isNaN(budgetValue) || budgetValue <= 0) {
        budgetAlert.innerHTML = 'Please enter a valid positive number for the budget.';
        budgetAlert.className = 'alert alert-error';
        budgetAlert.style.display = 'block';
        return; // yahan se bahar niklo, budget mat set karo
    }

    // ✅ FIX: budget = budgetValue (pehle ulta tha)
    budget = budgetValue;
    saveToStorage();

    budgetAlert.innerHTML = 'Budget set successfully!';
    budgetAlert.className = 'alert alert-success';
    budgetAlert.style.display = 'block';

    budgetInput.value = ''; // input clear karo
    render();
}

function addExpense() {
    var titleInput = document.getElementById('titleInput');
    var costInput = document.getElementById('costInput');
    var expenseAlert = document.getElementById('expenseAlert');
    var titleValue = titleInput.value.trim();
    var costValue = parseFloat(costInput.value);

    if (titleValue === '' || isNaN(costValue) || costValue <= 0) {
        expenseAlert.innerHTML = 'Please enter a valid title and a positive number for the cost.';
        expenseAlert.className = 'alert alert-error';
        expenseAlert.style.display = 'block';
        return; // yahan se bahar niklo
    }

    // ✅ FIX: expense array mein push karo
    expenses.push({ title: titleValue, cost: costValue });
    saveToStorage();

    expenseAlert.innerHTML = 'Expense added successfully!';
    expenseAlert.className = 'alert alert-success';
    expenseAlert.style.display = 'block';

    // inputs clear karo
    titleInput.value = '';
    costInput.value = '';

    render();
}

// ✅ NEW: Delete function
function deleteExpense(index) {
    expenses.splice(index, 1);
    saveToStorage();
    render();
}

// ✅ NEW: Edit functions
var editIndex = null;

function openEdit(index) {
    editIndex = index;
    document.getElementById('editTitle').value = expenses[index].title;
    document.getElementById('editCost').value = expenses[index].cost;
    document.getElementById('editModal').classList.add('open');
}

function saveEdit() {
    var newTitle = document.getElementById('editTitle').value.trim();
    var newCost = parseFloat(document.getElementById('editCost').value);

    if (newTitle === '' || isNaN(newCost) || newCost <= 0) return;

    expenses[editIndex].title = newTitle;
    expenses[editIndex].cost = newCost;
    
    saveToStorage();
    closeModal();
    render();
}

function closeModal() {
    document.getElementById('editModal').classList.remove('open');
    editIndex = null;
}

// Cancel button aur overlay click pe modal band karo
document.getElementById('cancelEditBtn').onclick = closeModal;
document.getElementById('editModal').onclick = function(e) {
    if (e.target === this) closeModal();
};

loadFromStorage();
render();