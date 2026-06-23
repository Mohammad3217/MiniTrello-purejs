const main = document.getElementById("main");
const tabs = document.getElementById("tabs");

function renderBordsTab() {
  const btns = allData.map((bord) => createTabBtn(bord.id, bord.title));
  tabs.replaceChildren(...btns);
}

function renderBord(bord) {
  if (!bord) {
    main.replaceChildren(createEmptyState());
    return;
  }

  const listsContainer = document.createElement("div");
  listsContainer.className = "board-lists";

  const lists = bord?.lists.map((list) => renderList(list));

  const div = document.createElement("div");
  div.className = "board";
  div.id = bord.id;

  const h = document.createElement("h3");
  h.className = "board-title";
  h.textContent = bord.title;

  const addListBtn = document.createElement("button");
  addListBtn.className = "btn btn-add-list";
  addListBtn.name = "addList";
  addListBtn.type = "button";
  addListBtn.innerHTML = `<span class="btn-icon">＋</span> Add new list`;

  listsContainer.replaceChildren(...lists, addListBtn);
  div.replaceChildren(h, listsContainer);
  main.replaceChildren(div);
  saveData(allData);
}

function renderList(list) {
  const cardsContainer = document.createElement("ul");
  cardsContainer.className = "list-cards";

  const cards = list?.cards.map((card) => renderCard(card));

  const ol = document.createElement("ol");
  ol.className = "list";
  ol.id = list.id;

  const h = document.createElement("h2");
  h.className = "list-title";
  h.textContent = list.title;

  const addCardBtn = document.createElement("button");
  addCardBtn.className = "btn btn-add-card";
  addCardBtn.name = "addCard";
  addCardBtn.type = "button";
  addCardBtn.innerHTML = `<span class="btn-icon">＋</span> Add new card`;

  cardsContainer.replaceChildren(...cards);
  ol.replaceChildren(h, cardsContainer, addCardBtn);
  return ol;
}

function renderCard(card) {
  const li = document.createElement("li");
  li.className = "card-item";
  li.id = card.id;
  li.textContent = card.title;
  return li;
}

function createTabBtn(id, title) {
  const btn = document.createElement("button");
  btn.className = "tab-btn";
  btn.id = id;
  btn.name = "tabsBtn";
  btn.textContent = title;
  return btn;
}

function createEmptyState() {
  const div = document.createElement("div");
  div.className = "empty-board-message";
  div.textContent =
    "📋 No board selected. Create a new board or select one from the tabs above.";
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
