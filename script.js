const btn = document.querySelector("#theme-btn");

btn.addEventListener("click", function () {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    btn.textContent = "Light mode";
  } else {
    btn.textContent = "Dark mode";
  }
});