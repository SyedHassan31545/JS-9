var budget = 0;
var expenses = [];


function render() {
    var total = 0;
    for (var i = 0; i < expenses.length; i++) {
        total += expenses[i].cost;
    }
    var remaining = budget - total;
    var totalBudget = document.getElementById('totalBudgetDisplay');
    var totalExpenses = document.getElementById('totalExpensesDisplay');
    totalBudget.innerHTML = budget;
    totalExpenses.innerHTML = total;
    var remainingBudget = document.getElementById('balanceDisplay');
    remainingBudget.innerHTML = remaining;
    return;
}
function setBudget() {
    var budgetInput = document.getElementById('budgetInput');
    var budgetAlert = document.getElementById('budgetAlert');
    var budgetValue = parseFloat(budgetInput.value);
    if (isNaN(budgetValue) || budgetValue <= 0) {
        budgetAlert.innerHTML = 'Please enter a valid positive number for the budget.';
        budgetAlert.className = 'alert alert-error';
        budgetAlert.style.display = 'block';
    } else {
        budgetAlert.innerHTML = 'Budget set successfully!';
        budgetAlert.className = 'alert alert-success';
        budgetAlert.style.display = 'block';
        // You can also store the budget value in a variable or localStorage for later use
    }
        budgetValue = budget;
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
    } else {
        expenseAlert.innerHTML = 'Expense added successfully!';
        expenseAlert.className = 'alert alert-success';
        expenseAlert.style.display = 'block';
        totalExpenses.innerHTML = parseFloat(totalExpenses.innerHTML) + costValue;
        // You can also add the expense to a list or table and update the total expenses and remaining budget
    }
    render();
}

