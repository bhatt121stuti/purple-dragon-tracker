// 1. DATA STORAGE: Load from browser memory or start empty
let myExpenses = JSON.parse(localStorage.getItem('dragonHoard')) || [];

// 2. DOM ELEMENTS
const addBtn = document.getElementById('add-btn');
const expenseList = document.getElementById('expense-list');
const totalDisplay = document.getElementById('total-amount');
const monthlyBody = document.getElementById('monthly-body');

// 3. ADDING AN ITEM
addBtn.onclick = function() {
    const title = document.getElementById('title').value;
    const amount = parseFloat(document.getElementById('amount').value);
    const date = document.getElementById('date').value;
    const category = document.getElementById('category').value;
    const desc = document.getElementById('description').value;

    if (title && !isNaN(amount) && date) {
        const newExpense = {
            id: Date.now(),
            title: title,
            amount: amount,
            date: date,
            category: category,
            description: desc
        };

        myExpenses.push(newExpense);
        saveAndRefresh();
        clearFields();
    } else {
        alert("Please fill in the Name, Price, and Date!");
    }
};

// 4. SAVING TO BROWSER (The "Database" replacement)
function saveAndRefresh() {
    localStorage.setItem('dragonHoard', JSON.stringify(myExpenses));
    renderAll();
}

// 5. DRAWING THE SCREEN
function renderAll() {
    expenseList.innerHTML = '';
    let total = 0;
    const filter = document.getElementById('filter-category').value;

    myExpenses.forEach(item => {
        if (filter === 'All' || item.category === filter) {
            total += item.amount;
            const li = document.createElement('li');
            li.innerHTML = `
                <div>
                    <strong>${item.title}</strong> (${item.category})<br>
                    <small>${item.date}</small>
                </div>
                <div style="text-align:right">
                    <strong>$${item.amount.toFixed(2)}</strong><br>
                    <button onclick="deleteItem(${item.id})" style="color:red; border:none; background:none; cursor:pointer;">🗑 Delete</button>
                </div>
            `;
            expenseList.appendChild(li);
        }
    });

    totalDisplay.innerText = total.toFixed(2);
    renderMonthlyTable();
}

// 6. MONTHLY BREAKDOWN (The table your criteria asked for)
function renderMonthlyTable() {
    const monthlyData = {};
    myExpenses.forEach(item => {
        const month = item.date.slice(0, 7); // Gets "YYYY-MM"
        monthlyData[month] = (monthlyData[month] || 0) + item.amount;
    });

    monthlyBody.innerHTML = '';
    Object.keys(monthlyData).sort().reverse().forEach(month => {
        const row = document.createElement('tr');
        row.innerHTML = `<td>${month}</td><td>$${monthlyData[month].toFixed(2)}</td>`;
        monthlyBody.appendChild(row);
    });
}

// 7. DELETE FUNCTION
function deleteItem(id) {
    myExpenses = myExpenses.filter(i => i.id !== id);
    saveAndRefresh();
}

function clearFields() {
    document.getElementById('title').value = '';
    document.getElementById('amount').value = '';
    document.getElementById('description').value = '';
}

// Start the app
renderAll();