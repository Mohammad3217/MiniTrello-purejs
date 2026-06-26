function saveData(data) {
  window.localStorage.setItem("allData", JSON.stringify(data));
}
function saveLastBord(id) {
  window.localStorage.setItem("lastBord", id);
}
function loadeLastBord() {
  const data = window.localStorage.getItem("lastBord");
  if (data) return data;
}
function loadData() {
  const data = window.localStorage.getItem("allData");
  if (data) return JSON.parse(data);
  return [];
}
