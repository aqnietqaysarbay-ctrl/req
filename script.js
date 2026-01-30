document.addEventListener("click", function () {
  const menu = document.querySelector(".logo");
  const menush = document.querySelector(".menush");
  const close = document.querySelector(".close");

  menu.addEventListener("click", function () {
    menush.classList.add("lop");
  });

  close.addEventListener("click", function () {
    menush.classList.remove("lop");
  });
});
