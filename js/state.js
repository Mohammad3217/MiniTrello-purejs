const allData = loadData();
function createBord(title, lists) {
  let id = Math.random();
  const obj = {};

  obj.id = id;
  obj.title = title || "not Name";
  obj.lists = lists || [];
  allData.push(obj);
  return obj;
}
function createList(title, cards) {
  let id = Math.random();
  const obj = {};
  obj.id = id;
  obj.title = title || "";
  obj.cards = cards || [];
  return obj;
}
function createCard(title) {
  let id = Math.random();
  const obj = {};
  obj.id = id;
  obj.title = title;
  return obj;
}
function addNewTo(array, obj) {
  array.push(obj);
}
function removeFrom(array, id) {
  const index = array.findIndex((item) => item.id == id);
  array.splice(index, 1);
}
function rename(obj, title) {
  obj.title = title;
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
function addCardToList(bordId, listId, title) {
  const bord = findBordById(bordId);
  const list = findListById(bordId,listId);
  const card = createCard(title);
  addNewTo(list.cards, card);
  return bord;
}
