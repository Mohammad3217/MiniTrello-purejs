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
});

// Async handlers for modal
async function handleAddBoard(target) {
  const title = await showModal({
    title: "Create New Board",
    placeholder: "Enter board name...",
    defaultValue: "My Board",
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
    title: "Add New List",
    placeholder: "Enter list name...",
    defaultValue: "New List",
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
    title: "Add New Card",
    placeholder: "Enter card title...",
    defaultValue: "New Task",
  });

  if (title === null || title === undefined) return; // User cancelled

  const bord = addCardToList(bordId, listId, title || "Untitled Card");
  renderBord(bord);
}
