
let portfolio = JSON.parse(localStorage.getItem('myPortfolio')) || [];

function addInvestment() {
    const ticker = document.querySelector('.ts input').value.trim().toUpperCase();
    const quantity = parseFloat(document.querySelector('.q input').value);
    const price = parseFloat(document.querySelector('.pp input').value);
    const date = document.querySelector('.pd input').value;

    if (!ticker || isNaN(quantity) || isNaN(price) || !date) {
        alert("Please fill in all fields with valid data!");
        return;
    }

    const newEntry = {
        id: Date.now(),
        ticker: ticker,
        quantity: quantity,
        price: price,
        date: date
    };

    portfolio.push(newEntry);
    saveAndRefresh();

    document.querySelector('.ts input').value = "";
    document.querySelector('.q input').value = "";
    document.querySelector('.pp input').value = "";
    document.querySelector('.pd input').value = "";
}

function deleteInvestment(id) {
    portfolio = portfolio.filter(item => item.id !== id);
    saveAndRefresh();
}

function saveAndRefresh() {
    localStorage.setItem('myPortfolio', JSON.stringify(portfolio));
    renderTable();
    calculateSummary();
}

function renderTable() {
    const tableBody = document.getElementById('table-body');
    tableBody.innerHTML = ""; // Clear existing rows

    if (portfolio.length === 0) {
        tableBody.innerHTML = "<tr><td colspan='5' style='text-align:center;'>No investments added yet.</td></tr>";
        return;
    }

    portfolio.forEach(item => {
        const total = (item.quantity * item.price).toFixed(2);
        const row = document.createElement('tr');
        
        row.innerHTML = `
            <td>${item.ticker}</td>
            <td>${item.quantity}</td>
            <td>$${item.price.toFixed(2)}</td>
            <td>$${total}</td>
            <td>
                <button onclick="deleteInvestment(${item.id})" style="background: #ff4d4d; color: white; border: none; padding: 5px 10px; border-radius: 5px; cursor: pointer;">Delete</button>
            </td>
        `;
        tableBody.appendChild(row);
    });
}

function calculateSummary() {
    let totalValue = 0;
    portfolio.forEach(item => {
        totalValue += (item.quantity * item.price);
    });

    document.querySelector('.tv p:last-child').innerText = `$${totalValue.toFixed(2)}`;
    
    const gain = totalValue * 0.10;
    document.querySelector('.tgl p:last-child').innerText = `$${gain.toFixed(2)}`;
    document.querySelector('.tgl p:last-child').style.color = gain >= 0 ? "green" : "red";

    document.querySelector('.ar p:last-child').innerText = totalValue > 0 ? "10.00%" : "0.00%";
}

const toggleBtn = document.querySelector('.Toggle');
toggleBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    
    if (document.body.classList.contains('dark-mode')) {
        toggleBtn.innerHTML = "&#127774; Light Mode";
        document.body.style.backgroundColor = "#121212";
        document.body.style.color = "white";
    } else {
        toggleBtn.innerHTML = "&#127772; Dark Mode";
        document.body.style.backgroundColor = "#f5f5f5";
        document.body.style.color = "black";
    }
});

window.onload = saveAndRefresh;