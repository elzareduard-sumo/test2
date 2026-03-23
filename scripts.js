// zadanie 1
const extractNumbers = (str) => {
  const matches = str.match(/\d/g);
  return matches ? matches.map(Number) : [];
};
console.log(extractNumbers("a1fg5hj6"));

// zadanie 2
const printFibonacci = (a = 0, b = 1) => {
  console.log(a);
  if (a >= 144) {
    return;
  }
  setTimeout(() => {
    printFibonacci(b, a + b);
  });
};
printFibonacci();
//zadanie 3
const getTtitles = async () => {
  try {
    const res = await fetch("https://fakestoreapi.com/products");
    if (!res.ok) throw new Error("oshibka");
    const items = await res.json();
    items.forEach((item) => {
      console.log(item.title);
    });
  } catch (error) {
    console.error("ошибка", error.message);
  }
};
getTtitles();
//zadanie 4
const box = document.querySelector("div");
box.addEventListener("click", (e) => {
  if (e.target.tagName === "BUTTON") {
    const color = e.target.textContent;
    document.body.style.backgroundColor = color;
  }
});
//zadanie 5
const btn = document.querySelector("#btn");
const zadanie = document.querySelector("#zadanie");
btn.addEventListener("click", () => {
  zadanie.classList.toggle("hide");
});
// zadanie 6
const numContainer = document.querySelector("#nole");
let count = 0;
const timer = setInterval(() => {
  count++;
  numContainer.textContent = count;
  if (count >= 100) {
    clearInterval(timer);
  }
}, 1);
//zadanie 7
const btnCyber = document.querySelector("#cyberpunk");
btnCyber.addEventListener("click", async () => {
  try {
    const res = await fetch("characters.json");
    if (!res.ok) throw new Error("oshibka");

    const data = await res.json();

    console.log("uspeshno", data);
  } catch (err) {
    console.error("oshibka", err.message);
  }
});
