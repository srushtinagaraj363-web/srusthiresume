document.getElementById("year").textContent = new Date().getFullYear();
var printButton = document.getElementById("print");
if (printButton) {
  printButton.addEventListener("click", function () { window.print(); });
}
