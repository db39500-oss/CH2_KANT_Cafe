const PRICE = 4500;
let qty = 0;

function render() {
  const totalEl = document.querySelector("#total");
  const qtyEl = document.querySelector("#qty");

  qtyEl.textContent = qty;
  const SumPrice = PRICE * qty;
  totalEl.textContent = `${SumPrice.toLocaleString("ko-KR")}원`;
}

render();

const p_btn = document.querySelector("#plus");
p_btn.addEventListener("click", (event) => {
  qty = qty + 1;
  render();

  console.log(event.target.id, qty);
});

const m_btn = document.querySelector("#minus");
m_btn.addEventListener("click", (evn) => {
  if (qty <= 0) {
    return;
  }
  qty = qty - 1;
  render();
  console.log(evn.target.id, qty);
});
