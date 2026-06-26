let inputTitleDebunce;
document.addEventListener("input", (e) => {
  clearTimeout(inputTitleDebunce);
  if (e.target?.name == "board-title") {
    inputTitleDebunce = setTimeout(() => {
      const bordId = e.target.parentElement.id;
      const bord = renameBord(bordId, e.target.value);
      renderBordsTab();
    }, 500);
  }
  if (e.target?.name == "list-title") {
    inputTitleDebunce = setTimeout(() => {
      const bordId = e.target.closest(".board")?.id;
      const listId = e.target.parentElement?.id;
      const bord = renameList(bordId, listId, e.target.value);
      renderBord(bord);
    }, 1000);
  }
});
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
  if (e.target?.name == "card") {
    handleRenameCard(e.target);
  }
  // toggle complited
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
  //del bord
  if (e.target?.name == "board-title") {
    const delBtn = document.querySelector(".delBtn");
    delBtn.style.left = "2vw";
  } else {
    const delBtn = document.querySelector(".delBtn");
    if (delBtn) {
      delBtn.style.left = "-22vw";
    }
  }
  if (e.target.closest(".delBtn")) {
    const bordId = e.target.closest(".board").id;
    removeBord(bordId);
    rerenderPage();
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
async function handleRenameCard(target) {
  const { bordId, listId } = handleIdis(target);
  const title = await showModal({
    title: "ویرایش عنوان",
    placeholder: "عنوانی برای کارت انتخاب کنید...",
    defaultValue: target.textContent,
  });
  if (title === null || title === undefined) return; // User cancelled
  const bord = renameCard(bordId, listId, target.id, title);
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
  const trash = document.querySelector(".trash");
  setTimeout(() => {
    trash.classList.add("active");
  }, 350);
  e.target.style.opacity = 0.2;
  // e.target.style.display = "none";
  if (e.target?.name == "card") {
    const prevBordId = e.target.closest(".board")?.id;
    const prevListId = e.target.closest(".list")?.id;
    const cardId = `${e.target.id}`;
    const data = { isDraged: "card", prevBordId, prevListId, cardId };
    e.dataTransfer.setData("text/plain", JSON.stringify(data));
  }
  if (e.target?.name == "list") {
    const prevBordId = e.target.closest(".board")?.id;
    const listId = `${e.target.id}`;
    const data = { isDraged: "list", prevBordId, listId };
    e.dataTransfer.setData("text/plain", JSON.stringify(data));
  }
});

document.addEventListener("dragleave", (e) => {
  const listElement = e.target.closest(".list");
  const listUlElement = e.target.closest(".list-cards");
  const boardElement = e.target.closest(".board-lists");
  const cardElement = e.target.closest(".card-item");
  const data = e.dataTransfer.getData("text/plain");
  const { isDraged, prevBordId, prevListId, listId, cardId } = JSON.parse(data);
  // if (isDraged == "card" && listUlElement) {
  //   listUlElement.classList.remove("drag-over");
  //   Array.from(listUlElement.children).forEach((cardEl) =>
  //     cardEl.classList.remove("top", "bottom"),
  //   );
  // }
  // if (isDraged == "card" && cardElement && e.target?.name == "card") {
  //   cardElement.classList.remove("top", "bottom");
  // }
  // if (isDraged == "list" && e.target?.name == "list" && boardElement) {
  //   listElement.classList.remove("dropover", "right", "left");
  // }
  if (e.target?.name == "trash") {
    e.target.classList.remove("hover");
  }
});
// document.addEventListener("dragenter", (e) => {
document.addEventListener("dragover", (e) => {
  e.preventDefault();
  const listElement = e.target.closest(".list");
  const listUlElement = e.target.closest(".list-cards");
  const boardElement = e.target.closest(".board-lists");
  const cardElement = e.target.closest(".card-item");
  const data = e.dataTransfer.getData("text/plain");
  const trashElement = e.target.closest(".trash");
  const { isDraged, prevBordId, prevListId, listId, cardId } = JSON.parse(data);

  if (isDraged == "card" && listUlElement) {
    document
      .querySelectorAll(".drag-over")
      .forEach((ulElement) => ulElement.classList.remove("drag-over"));
    listUlElement.classList.add("drag-over");
  }
  // if (isDraged == "card" && listUlElement && e.target?.name == "card") {
  //   // listUlElement.classList.add("drag-over");
  //   const clientY = e.clientY;
  //   const cardsY = cardElement.getBoundingClientRect().y;
  //   const cardsHeight = cardElement.getBoundingClientRect().height;
  //   const margin = clientY <= cardsY + cardsHeight / 2 ? "top" : "bottom";
  //   if (margin == "top") {
  //     cardElement.classList.remove("bottom");
  //   } else {
  //     cardElement.classList.remove("top");
  //   }
  //   cardElement.classList.add(margin);
  // }
  // if (isDraged == "list" && listElement) {
  //   const clientX = e.clientX;
  //   const listsX = listElement.getBoundingClientRect().x;
  //   const listsWidth = listElement.getBoundingClientRect().width;
  //   const margin = clientX <= listsX + listsWidth / 2 ? "left" : "right";
  //   if (margin == "left") {
  //     listElement.classList.remove("right");
  //   } else {
  //     listElement.classList.remove("left");
  //   }
  //   listElement.classList.add("dropover", margin);
  // }
  if (trashElement) {
    e.target.classList.add("hover");
  }
});

document.addEventListener("drop", (e) => {
  e.preventDefault();
  // console.log(e);
  const bordElement = e.target.closest(".board-lists");
  const listElement = e.target.closest(".list");
  const listUlElement = e.target.closest(".list-cards");
  const cardElement = e.target.closest(".card-item");
  const data = e.dataTransfer.getData("text/plain");
  const trashElement = e.target.closest(".trash");
  const { isDraged, prevBordId, prevListId, listId, cardId } = JSON.parse(data);
  let cardsIndex;
  let listsIndex;
  if (isDraged == "list" && bordElement) {
    const bordId = bordElement.parentElement.id;
    if (listElement) {
      listsIndex = Array.from(bordElement.children).indexOf(listElement);
    }
    const newBord = swapList(prevBordId, bordId, listId, listsIndex);
    setTimeout(() => {
      renderBord(newBord);
    }, 350);
  }

  if (isDraged == "card" && bordElement && listUlElement) {
    const bordId = bordElement.parentElement.id;
    const listId = listUlElement.parentElement.id;
    if (cardElement) {
      cardsIndex = Array.from(listUlElement.children).indexOf(cardElement);
    }
    const newBord = swapCard(
      prevBordId,
      prevListId,
      bordId,
      listId,
      cardId,
      cardsIndex,
    );
    setTimeout(() => {
      renderBord(newBord);
    }, 350);
  }
  if (trashElement) {
    if (isDraged == "card") {
      const newBord = removeCard(prevBordId, prevListId, cardId);
      setTimeout(() => {
        renderBord(newBord);
      }, 350);
    }
    if (isDraged == "list") {
      const newBord = removelist(prevBordId, listId);
      setTimeout(() => {
        renderBord(newBord);
      }, 350);
    }
  }
});

document.addEventListener("dragend", (e) => {
  const trash = document.querySelector(".trash");
  document
    .querySelectorAll(".list-cards")
    .forEach((btn) => btn.classList.remove("drag-over"));
  setTimeout(() => {
    e.target.style.opacity = 1;
    trash.classList.remove("active");
  }, 350);
});
