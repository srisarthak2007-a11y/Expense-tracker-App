const form    = document.getElementById('expense-form');
const titleEl = document.getElementById('text');
const amountEl= document.getElementById('amount');
const typeEl  = document.getElementById('type');
const list    = document.getElementById('list');
const balance = document.getElementById('balance');

let transactions = JSON.parse(localStorage.getItem('transactions')) || [];

function render() {
  list.innerHTML = '';

  transactions.forEach((t, i) => {
    const li = document.createElement('li');
    li.className = t.type;
    li.innerHTML = `${t.text} — ₹${t.amount}
      <button class="delete-btn" onclick="remove(${i})">X</button>`;
    list.appendChild(li);
  });

  const total = transactions.reduce((sum, t) =>
    t.type === 'income' ? sum + t.amount : sum - t.amount, 0);
  balance.innerText = `₹${total}`;
}

function remove(i) {
  transactions.splice(i, 1);
  save();
}

function save() {
  localStorage.setItem('transactions', JSON.stringify(transactions));
  render();
}

form.addEventListener('submit', e => {
  e.preventDefault();
  transactions.push({
    text: titleEl.value,
    amount: +amountEl.value,
    type: typeEl.value
  });
  titleEl.value = amountEl.value = '';
  save();
});

render();