let expenses = JSON.parse(localStorage.getItem("expenses")) || [];
let chart;

function addExpense() {
  const name = document.getElementById("name").value;
  const amount = document.getElementById("amount").value;
  const category = document.getElementById("category").value;

  if (!name || !amount || !category) return alert("Fill all fields");

  expenses.push({ name, amount: Number(amount), category });
  localStorage.setItem("expenses", JSON.stringify(expenses));

  document.getElementById("name").value = "";
  document.getElementById("amount").value = "";
  document.getElementById("category").value = "";

  render();
}

function deleteExpense(index) {
  expenses.splice(index, 1);
  localStorage.setItem("expenses", JSON.stringify(expenses));
  render();
}

function render() {
  const list = document.getElementById("expense-list");
  list.innerHTML = "";

  let total = 0;
  const totals = {};

  expenses.forEach((e, i) => {
    total += e.amount;
    totals[e.category] = (totals[e.category] || 0) + e.amount;

    list.innerHTML += `
      <tr>
        <td>${e.name}</td>
        <td>${e.category}</td>
        <td>₹${e.amount}</td>
        <td><button class="delete-btn" onclick="deleteExpense(${i})">Delete</button></td>
      </tr>
    `;
  });

  document.getElementById("total").innerText = total;
  document.getElementById("entryCount").innerText = expenses.length;

  updateSummary(totals);
  updateChart(totals);
}

function updateSummary(totals) {
  const entries = Object.entries(totals);
  if (entries.length === 0) return;

  entries.sort((a, b) => b[1] - a[1]);

  document.getElementById("highestCat").innerText = entries[0][0];
  document.getElementById("lowestCat").innerText = entries[entries.length - 1][0];
}

function updateChart(totals) {
  if (chart) chart.destroy();

  chart = new Chart(document.getElementById("expenseChart"), {
    type: "bar",
    data: {
      labels: Object.keys(totals),
      datasets: [{
        data: Object.values(totals),
        backgroundColor: "#0a84ff",
        borderRadius: 10,
        barThickness: 45   // 👈 thicker bars
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false, // 👈 allows height control
      plugins: {
        legend: { display: false }
      },
      layout: {
        padding: {
          top: 10,
          bottom: 0
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          ticks: {
            color: "#aaa",
            padding: 6
          },
          grid: {
            color: "rgba(255,255,255,0.05)"
          }
        },
        x: {
          ticks: { color: "#aaa" },
          grid: { display: false }
        }
      }
    }
  });
}


render();
