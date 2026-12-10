"use strict";

const copyButton = document.querySelector("#copy");
const ciphertext = document.querySelector("#cipher");
const status = document.querySelector("#status");
const revealButton = document.querySelector("#reveal");
const clues = document.querySelector("#clues");

copyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(ciphertext.textContent.trim());
    status.textContent = "Encrypted message copied.";
  } catch (error) {
    status.textContent = "Copy failed. Select the encrypted message and copy it manually.";
  }
});

revealButton.addEventListener("click", () => {
  const nextClue = clues.querySelector("li[hidden]");

  if (!nextClue) {
    revealButton.disabled = true;
    return;
  }

  nextClue.hidden = false;
  nextClue.classList.add("fresh");

  if (!clues.querySelector("li[hidden]")) {
    revealButton.textContent = "All clues revealed";
    revealButton.disabled = true;
  }
});
