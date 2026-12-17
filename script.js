const card = document.getElementById("card");
const cover = document.getElementById("cover");
const reset = document.getElementById("reset");

function openCard() {
  card.classList.add("open");
  reset.classList.add("visible");
  cover.setAttribute("aria-label", "賀卡已開啟");
}

function closeCard() {
  card.classList.remove("open");
  reset.classList.remove("visible");
  cover.setAttribute("aria-label", "開啟賀卡");
  cover.focus();
}

cover.addEventListener("click", openCard);
reset.addEventListener("click", closeCard);
