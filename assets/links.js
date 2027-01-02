// Match the existing privacy URL on GitHub Pages and keep offline previews usable.
if (location.protocol === "file:") {
  for (const link of document.querySelectorAll('a[href="./"]')) {
    link.href = new URL("index.html", link.href).href;
  }
}
const languages = document.querySelector("details");
document.addEventListener("click", event => {
  if (!languages.contains(event.target)) languages.open = false;
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && languages.open) {
    languages.open = false;
    languages.querySelector("summary").focus();
  }
});
