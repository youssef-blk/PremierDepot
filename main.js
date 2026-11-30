document.getElementById("myForm").addEventListener("submit", function (event) {
  event.preventDefault();
});

function showAge() {
  const name = document.getElementById("name").value;
  const birth = new Date(document.getElementById("birth").value);
  const message = document.getElementById("message");
  let dateBirth = Date.now() - birth;
  let age = dateBirth / (1000 * 60 * 60 * 24 * 365.25);
  if (Date.now() <= birth || age > 120) {
    message.innerHTML = "Your Birth Date Is Invalid";
  } else {
    message.innerHTML = `${name}, You Are ${age.toFixed(1)} years old.`;
  }
}
