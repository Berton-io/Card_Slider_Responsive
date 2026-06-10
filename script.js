const radioOne = document.getElementById("one");
const radioTwo = document.getElementById("two");

const autoPlayInterval = 3000;

setInterval(() => {
  if (radioOne.checked) {
    radioTwo.checked = true;
  } else {
    radioOne.checked = true;
  }
}, autoPlayInterval);
