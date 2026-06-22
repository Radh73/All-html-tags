const canvas = document.getElementById('eCanvas');
const ctx = canvas.getContext("2d");
ctx.fillStyle = "red";
ctx.fillRect(10, 10, 150, 75);

const form = document.getElementById("cal");
const a = form.elements["a"];
const b = form.elements["b"];
const result = form.elements["result"];

function updateResult() {
  const aValue = a.valueAsNumber;
  const bValue = b.valueAsNumber;
  result.value = aValue + bValue;
}

form.addEventListener("input", updateResult);

updateResult();

customElements.define('slot-el', class extends HTMLElement {
  connectedCallback() {
    const shadow = this.attachShadow({ mode: 'open'});
    shadow.innerHTML = `
      <slot>Default title</slot>
    `;
  }
});

const template = document.getElementById('temp');
const container = document.getElementById('cont');

const clone = template.content.cloneNode(true);
const cloneTitle = clone.querySelector('.title');
cloneTitle.textContent = 'New title';

container.appendChild(clone);