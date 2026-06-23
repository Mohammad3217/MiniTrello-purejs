function saveData(data) {
  window.localStorage.setItem("allData", JSON.stringify(data));
}
function loadData() {
  const data = window.localStorage.getItem("allData");
  if (data) return JSON.parse(data);
  return [];
}
