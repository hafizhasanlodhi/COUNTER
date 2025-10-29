let increment = 0;

function inc() {
  let h2 = document.querySelector("h2");
  increment++;
  h2.textContent = increment;
}

function dcr() {
  let h2 = document.querySelector("h2");
  increment--;
  h2.textContent = increment;
}

function reset() {
  location.reload();
}
