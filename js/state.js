const allData = loadData();
const createUniqueId = (() => {
  let c = 0;
  return () =>
    Date.now().toString(36) +
    (c++).toString(36).padStart(4, "0") +
    Math.random().toString(36).substring(2, 5);
})();
function createBord(title, lists) {
  const id = createUniqueId();
  const obj = {};

  obj.id = id;
  obj.title = title || "not Name";
  obj.lists = lists || [];
  allData.push(obj);
  return obj;
}
function createList(title, cards) {
  const id = createUniqueId();
  const obj = {};
  obj.id = id;
  obj.title = title || "";
  obj.cards = cards || [];
  return obj;
}
function createCard(title) {
  const id = createUniqueId();
  const obj = {};
  obj.id = id;
  obj.title = title;
  obj.complited = false;
  return obj;
}
function addNewTo(array, obj, index = undefined) {
  if (index != undefined && index != null) {
   array.splice(index, 0, obj);
  } else {
    array.push(obj);
  }
}

function removeFrom(array, id) {
  const index = array.findIndex((item) => item.id == id);
  array.splice(index, 1);
}
function rename(obj, title) {
  obj.title = title;
}
function updateCardComplited(card, complited) {
  card.complited = complited;
}
function findBordById(id) {
  return allData.find((b) => b.id == id);
}
function findListById(bordId, id) {
  const lists = findBordById(bordId)?.lists;
  return lists.find((l) => l.id == id);
}
function findCardById(bordId, listId, id) {
  const cards = findListById(bordId, listId)?.cards;
  return cards.find((c) => c.id == id);
}
function addListToBord(bordId, title) {
  const bord = findBordById(bordId);
  const list = createList(title);
  addNewTo(bord.lists, list);
  return bord;
}
function addCardToList(bordId, listId, title, index = undefined) {
  const bord = findBordById(bordId);
  const list = findListById(bordId, listId);
  const card = createCard(title);
  addNewTo(list.cards, card, index);
  return bord;
}
function removeCardToList(bordId, listId, cardId) {
  const bord = findBordById(bordId);
  const list = findListById(bordId, listId);
  removeFrom(list.cards, cardId);
  return bord;
}
function swapCard(
  prevBordId,
  prevListId,
  bordId,
  listId,
  cardId,
  index = undefined,
) {
  const card = findCardById(prevBordId, prevListId, cardId);
  const prevBord = findBordById(bordId);
  const list = findListById(bordId, listId);
  const bord = removeCardToList(prevBordId, prevListId, cardId);
  addNewTo(list.cards, card, index);
  return bord;
}
