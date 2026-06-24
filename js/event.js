document.addEventListener("click", (e) => {
  // Tab button click
  if (e.target?.name == "tabsBtn") {
    const bordId = e.target?.id;
    const bord = findBordById(bordId);
    renderBord(bord);
    // Update active tab
    document
      .querySelectorAll(".tab-btn")
      .forEach((btn) => btn.classList.remove("active"));
    e.target.classList.add("active");
  }

  // Add board
  if (e.target?.name == "addBord" || e.target.closest?.('[name="addBord"]')) {
    const target = e.target.closest?.('[name="addBord"]') || e.target;
    handleAddBoard(target);
  }

  // Add list
  if (e.target?.name == "addList" || e.target.closest?.('[name="addList"]')) {
    const target = e.target.closest?.('[name="addList"]') || e.target;
    handleAddList(target);
  }

  // Add card
  if (e.target?.name == "addCard" || e.target.closest?.('[name="addCard"]')) {
    const target = e.target.closest?.('[name="addCard"]') || e.target;
    handleAddCard(target);
  }
  if (
    e.target?.name == "checkedCard" ||
    e.target.closest?.('[name="checkedCard"]')
  ) {
    const { bordId, listId } = handleIdis(e.target);

    const check = e.target.checked;
    const card = findCardById(bordId, listId, e.target.parentElement.id);
    updateCardComplited(card, check);
    saveData(allData);
  }
});

// Async handlers for modal
async function handleAddBoard(target) {
  const title = await showModal({
    title: "افزودن یک صفحه جدید",
    placeholder: "نامی برای صفحه انتخاب کنید",
    defaultValue: "صفحه بدون عنوان ",
  });

  if (title === null || title === undefined) return; // User cancelled

  const bord = createBord(title || "Untitled Board");
  renderBordsTab();
  renderBord(bord);

  // Set active tab
  const tabs = document.querySelectorAll(".tab-btn");
  tabs.forEach((btn) => btn.classList.remove("active"));
  const lastTab = tabs[tabs.length - 1];
  if (lastTab) lastTab.classList.add("active");
}

async function handleAddList(target) {
  const boardElement = target.closest(".board");
  if (!boardElement) return;
  const bordId = boardElement.id;

  const title = await showModal({
    title: "افزودن لیست جدید",
    placeholder: "نامی برای لیست وارد کنید...",
    defaultValue: "لیست جدید",
  });

  if (title === null || title === undefined) return; // User cancelled

  const bord = addListToBord(bordId, title || "Untitled List");
  renderBord(bord);
}

async function handleAddCard(target) {
  const listElement = target.closest(".list");
  if (!listElement) return;
  const boardElement = listElement.closest(".board");
  if (!boardElement) return;
  const bordId = boardElement.id;
  const listId = listElement.id;

  const title = await showModal({
    title: "افزودن کارت جدید",
    placeholder: "عنوانی برای کارت انتخاب کنید...",
    defaultValue: "کارت جدید",
  });

  if (title === null || title === undefined) return; // User cancelled

  const bord = addCardToList(bordId, listId, title || "Untitled Card");
  renderBord(bord);
}
function handleIdis(target) {
  const listElement = target.closest(".list");
  const boardElement = listElement.closest(".board");
  const bordId = boardElement.id;
  const listId = listElement.id;
  return { bordId, listId };
}
document.addEventListener("dragstart", (e) => {
  e.target.style.opacity = 0;
  if (e.target?.name == "card") {
    const prevBordId = e.target.closest(".board")?.id;
    const prevListId = e.target.closest(".list")?.id;
    const cardId = `${e.target.id}`;
    idis = { prevBordId, prevListId, cardId };
    e.dataTransfer.setData("text/plain", JSON.stringify(idis));
  }
  if (e.target?.name == "list-cards") {
    // const cardId =e.target.id
    console.log(e.target.name);
  }
});
document.addEventListener("dragover", (e) => {
  e.preventDefault();
  // console.log(e);
});

document.addEventListener("dragenter", (e) => {
  const listElement = e.target.closest(".list-cards");
  const boardElement = e.target.closest(".board-lists");
  if (listElement && boardElement) {
    // setTimeout(() => {
    listElement.classList.add("drag-over");
    // }, 300);
  }
});
//   if (e.target?.name=="board-lists") {
//     console.log("bord");
//   }
//   if (e.target?.name == "list-cards") {
//     const ul=e.target.parentElement
//     console.log("ul");
//     // console.log(ul);
//     // console.log(e.target.getBoundingClientRect());
//   }
// });

document.addEventListener("dragleave", (e) => {
  const listElement = e.target.closest(".list-cards");
  const boardElement = e.target.closest(".board-lists");
  if (e.target?.name == "list-cards") {
    // setTimeout(() => {
    listElement.classList.remove("drag-over");
    // }, 300);
  }
});

document.addEventListener("drop", (e) => {
  e.preventDefault();
  const bord = e.target.closest(".board-lists");
  const list = e.target.closest(".list-cards");
  const card = e.target.closest(".card-item");
  const data = e.dataTransfer.getData("text/plain");
  let cardsIndex;
  if (data) {
    const { prevBordId, prevListId, cardId } = JSON.parse(data);
    if (bord && !list) {
      const bordId = bord.parentElement.id;
      // console.log("onbord");
    }
    if (bord && list) {
      const bordId = bord.parentElement.id;
      const listId = list.parentElement.id;
      if (card) {
        const clientY = e.clientY;
        const cardsY = card.getBoundingClientRect().y;
        const cardsHeight = card.getBoundingClientRect().height;
        cardsIndex = Array.from(list.children).indexOf(card);
        clientY >= cardsY + cardsHeight / 2 && ++cardsIndex;
      }
      const newBord = swapCard(
        prevBordId,
        prevListId,
        bordId,
        listId,
        cardId,
        cardsIndex,
      );
      renderBord(newBord);
    }
  }
});

document.addEventListener("dragend", (e) => {
  document
    .querySelectorAll(".list-cards")
    .forEach((btn) => btn.classList.remove("drag-over"));
  setTimeout(() => {
    e.target.style.opacity = 1;
  }, 350);
});
