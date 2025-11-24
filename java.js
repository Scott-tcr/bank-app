const buttons = document.querySelectorAll(".btn");

buttons.forEach((btn) => {
  btn.addEventListener("click", function() {
    alert("Je hebt geklikt op: " + btn.textContent);
  });
});
