document.querySelector(".search__input").addEventListener("keypress", () => {
  if (event.key === "Enter" && document.querySelector(".search__input").value !== "") {
    console.log(document.querySelector(".search__input").value);
    document.querySelector(".search__input").value = "";
  };
});
