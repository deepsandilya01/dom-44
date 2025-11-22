let main = document.querySelector("main");
let button = document.querySelector("button");

let arr = [
  "Keep coding.",
  "Trust the process.",
  "Code. Debug. Repeat.",
  "Eat. Sleep. Code.",
  "Think twice, code once.",
  "Stay curious.",
  "Bug found!",
  "Fixed it!",
  "Push your limits.",
  "Build something.",
  "Code with purpose.",
  "Less code, more impact.",
  "Logic wins.",
  "Focus mode.",
  "Stay consistent.",
];

button.addEventListener("click", () => {
  let div = document.createElement("div");
  let h1 = document.createElement("h1");

  let a = Math.floor(Math.random() * arr.length);
  h1.innerText = arr[a];
  h1.style.color = "white";
  div.appendChild(h1);

  let x = Math.floor(Math.random() * 100);
  let y = Math.floor(Math.random() * 100);

  let c1 = Math.floor(Math.random() * 256);
  let c2 = Math.floor(Math.random() * 256);
  let c3 = Math.floor(Math.random() * 256);
  let r = Math.floor(Math.random() * 360);
  let scl = Math.floor(Math.random() * 3);
  // div.style.transform = `scale(${scl}) rotate(${r}deg)`;

  div.classList.add("div");

  div.style.left = x + "%";
  div.style.top = y + "%";
  div.style.backgroundColor = `rgb(${c1}, ${c2}, ${c3})`;
  div.style.rotate = r + "deg";
  div.style.scale = scl;
  main.append(div);
});
