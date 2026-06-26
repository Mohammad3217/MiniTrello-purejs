const main = document.getElementById("main");
const tabs = document.getElementById("tabs");

function renderBordsTab(lastBordId = undefined) {
  const activeBordId = lastBordId || allData[0]?.id;
  const btns = allData.map((bord) =>
    bord.id == activeBordId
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
  saveLastBord(bord.id);
  const listsContainer = document.createElement("div");
  listsContainer.className = "board-lists";
  listsContainer.name = "board-lists";

  const lists = bord?.lists.map((list) => renderList(list));

  const div = document.createElement("div");
  div.className = "board";
  div.id = bord.id;
  const trash = document.createElement("div");
  trash.name = "trash";
  trash.className = "trash";
  trash.textContent = "حذف";
  trash.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="size-6"><path fill-rule="evenodd" d="M16.5 4.478v.227a48.816 48.816 0 0 1 3.878.512.75.75 0 1 1-.256 1.478l-.209-.035-1.005 13.07a3 3 0 0 1-2.991 2.77H8.084a3 3 0 0 1-2.991-2.77L4.087 6.66l-.209.035a.75.75 0 0 1-.256-1.478A48.567 48.567 0 0 1 7.5 4.705v-.227c0-1.564 1.213-2.9 2.816-2.951a52.662 52.662 0 0 1 3.369 0c1.603.051 2.815 1.387 2.815 2.951Zm-6.136-1.452a51.196 51.196 0 0 1 3.273 0C14.39 3.05 15 3.684 15 4.478v.113a49.488 49.488 0 0 0-6 0v-.113c0-.794.609-1.428 1.364-1.452Zm-.355 5.945a.75.75 0 1 0-1.5.058l.347 9a.75.75 0 1 0 1.499-.058l-.346-9Zm5.48.058a.75.75 0 1 0-1.498-.058l-.347 9a.75.75 0 0 0 1.5.058l.345-9Z" clip-rule="evenodd" /></svg>`;
  const removeBTN = document.createElement("button");
  removeBTN.className = "btn btn-primary delBtn";
  removeBTN.innerHTML = `<span class="btn-icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="size-5"><path fill-rule="evenodd" d="M16.5 4.478v.227a48.816 48.816 0 0 1 3.878.512.75.75 0 1 1-.256 1.478l-.209-.035-1.005 13.07a3 3 0 0 1-2.991 2.77H8.084a3 3 0 0 1-2.991-2.77L4.087 6.66l-.209.035a.75.75 0 0 1-.256-1.478A48.567 48.567 0 0 1 7.5 4.705v-.227c0-1.564 1.213-2.9 2.816-2.951a52.662 52.662 0 0 1 3.369 0c1.603.051 2.815 1.387 2.815 2.951Zm-6.136-1.452a51.196 51.196 0 0 1 3.273 0C14.39 3.05 15 3.684 15 4.478v.113a49.488 49.488 0 0 0-6 0v-.113c0-.794.609-1.428 1.364-1.452Zm-.355 5.945a.75.75 0 1 0-1.5.058l.347 9a.75.75 0 1 0 1.499-.058l-.346-9Zm5.48.058a.75.75 0 1 0-1.498-.058l-.347 9a.75.75 0 0 0 1.5.058l.345-9Z" clip-rule="evenodd" /></svg></span>`;

  const h = document.createElement("input");
  h.className = "board-title";
  h.name = "board-title";
  h.value = bord.title;

  const addListBtn = document.createElement("button");
  addListBtn.className = "btn btn-add-list";
  addListBtn.name = "addList";
  addListBtn.type = "button";
  addListBtn.innerHTML = `</span><span class="btn-icon">＋</span> افزودن لیست جدید`;

  listsContainer.replaceChildren(...lists, addListBtn);
  div.replaceChildren(trash, h, listsContainer, removeBTN);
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

function createTabBtn(id, title, classList = "") {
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
    "📋  هیچ صفحه ای یافت نشد...!   میتونی با استفاده از دکمه بالا یه صفحه جدید بسازی... ";
  return div;
}

// Select first board if exists
function rerenderPage() {
  if (allData.length > 0) {
    const lastBordId = loadeLastBord();
    if (lastBordId) {
      const newBord = findBordById(lastBordId);
      if (newBord) {
        renderBord(newBord);
        renderBordsTab(lastBordId);
      } else {
        renderBord(allData[0]);
        renderBordsTab();
      }
      // Initial render
    } else {
      renderBord(allData[0]);
    }
  } else {
    renderBordsTab();
    saveData(allData);
    main.replaceChildren(createEmptyState());
  }
}
rerenderPage();
