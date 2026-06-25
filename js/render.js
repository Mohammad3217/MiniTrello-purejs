const main = document.getElementById("main");
const tabs = document.getElementById("tabs");

function renderBordsTab() {
  const btns = allData.map((bord) =>
    bord.id == allData[0].id
      ? createTabBtn(bord.id, bord.title, " active")
      : createTabBtn(bord.id, bord.title),
  );
  tabs.replaceChildren(...btns);
}

function renderBord(bord) {
  if (!bord) {
    main.replaceChildren(createEmptyState());
    return;
  }

  const listsContainer = document.createElement("div");
  listsContainer.className = "board-lists";
  listsContainer.name = "board-lists";

  const lists = bord?.lists.map((list) => renderList(list));

  const div = document.createElement("div");
  div.className = "board";
  div.id = bord.id;

  const h = document.createElement("input");
  h.className = "board-title";
  h.name = "board-title";
  h.value = bord.title;

  const addListBtn = document.createElement("button");
  addListBtn.className = "btn btn-add-list";
  addListBtn.name = "addList";
  addListBtn.type = "button";
  addListBtn.innerHTML = `<span class="btn-icon">＋</span> افزودن لیست جدید`;

  listsContainer.replaceChildren(...lists, addListBtn);
  div.replaceChildren(h, listsContainer);
  main.replaceChildren(div);
  saveData(allData);
}

function renderList(list) {
  const cardsContainer = document.createElement("ul");
  cardsContainer.className = "list-cards";
  cardsContainer.name = "list-cards";

  const cards = list?.cards.map((card) => renderCard(card));

  const div = document.createElement("div");
  div.className = "list";
  div.name = "list";
  div.id = list.id;

  const h = document.createElement("input");
  h.className = "list-title";
  h.name = "list-title";
  h.value = list.title;

  const addCardBtn = document.createElement("button");
  addCardBtn.className = "btn btn-add-card";
  addCardBtn.name = "addCard";
  addCardBtn.type = "button";
  addCardBtn.innerHTML = `<span class="btn-icon">＋</span> افزودن کارت `;

  cardsContainer.replaceChildren(...cards);
  div.replaceChildren(h, cardsContainer, addCardBtn);
  div.draggable = true;
  return div;
}

function renderCard(card) {
  const li = document.createElement("li");
  const check = document.createElement("input");
  const title = document.createTextNode(card.title);
  check.type = "checkbox";
  check.name = "checkedCard";
  check.checked = card.complited;
  li.className = "card-item";
  li.id = card.id;
  li.replaceChildren(title, check);
  li.draggable = true;
  li.name = "card";
  return li;
}

function createTabBtn(id, title, classList="") {
  const btn = document.createElement("button");
  btn.className = "tab-btn" + classList;
  btn.id = id;
  btn.name = "tabsBtn";
  btn.textContent = title;
  return btn;
}

function createEmptyState() {
  const div = document.createElement("div");
  div.className = "empty-board-message";
  div.textContent =
    "📋 هنوز هیچ صفحه ای نداری؟ میتونی با استفاده از دکمه بالا یه صفحه جدید بسازی... ";
  return div;
}

// Initial render
renderBordsTab();
// Select first board if exists
if (allData.length > 0) {
  renderBord(allData[0]);
} else {
  main.replaceChildren(createEmptyState());
}
