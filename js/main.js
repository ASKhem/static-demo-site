console.log("this is a static site");
const h1 = document.querySelector("h1");
const button = document.querySelector("button");

let happy = true;
button.addEventListener("click", () => {
    h1.innerText = happy ? "happy" : "not happy";
    happy = !happy;
});
