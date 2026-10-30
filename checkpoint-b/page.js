// Checkpoint B — your behaviour. Build it to checkpoint-b/spec.md.
//
// The data is given to you:
import { items } from "./items.js";

// Export renderItems(list), matching() and start(), as the spec describes.
// Nothing is started for you. Everything you need is in modules 00 to 13.

import { items } from "./items.js";

// 1. Draw items on the page
export function renderItems(list) {
  const ul = document.getElementById("list");

  ul.innerHTML = "";

  list.forEach(function(item) {
    const li = document.createElement("li");

    li.className = "product";
    li.textContent = item.name;

    ul.append(li);
  });
}

// 2. Filter items under 100 EGP
export function matching() {
  return items.filter(function(item) {
    return item.price < 100;
  });
}

// 3. Start the page
export function start() {
  renderItems(items);

  const button = document.getElementById("filter-button");

  button.addEventListener("click", function() {
    renderItems(matching());
  });
}

