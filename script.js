const form = document.querySelector('#advent-form')
const input = document.querySelector('#thought')
const tree = document.querySelector('#ornaments')

form.addEventListener("submit",(event) => {
    event.preventDefault();

    const text = input.value.trim();
    if (!text) return;

    const flake = document.createElement("button");
    flake.className = "flake";
    flake.type = "button";
    flake.setAttribute("aria-label", text)

    const image = document.createElement("img");
    image.src = "snowflake.png"
    image.alt = "";
    image.className = "flake-image";

    const label = document.createElement("span");
    label.textContent = text;

    flake.append(image, label);

    flake.style.left = `${10 + Math.random() * 70}% `;
    flake.style.top = `${10 + Math.random() * 72}% `;

    tree.appendChild(flake);
    input.value = "";
    input.focus();
});