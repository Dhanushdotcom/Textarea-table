
    const textarea = document.getElementById("messageBox");
    const counter = document.getElementById("counter");
    const warning = document.getElementById("warning");
    const maxLength = 200;

    textarea.addEventListener("input", () => {
      let typedChars = textarea.value.length;
      let remaining = maxLength - typedChars;

      counter.textContent = `${typedChars} / ${maxLength} characters`;

      if (typedChars >= maxLength) {
        warning.style.display = "block";
      } else {
        warning.style.display = "none";
      }
    });