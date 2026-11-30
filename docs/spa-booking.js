for (const entry of document.querySelectorAll("[data-booking]")) {
  const button = entry.querySelector("[data-copy-booking]");
  const details = entry.querySelector("details");
  const message = details.querySelector("p");
  const status = entry.querySelector("[role='status']");

  if (!navigator.clipboard?.writeText) continue;
  button.hidden = false;
  button.addEventListener("click", async () => {
    status.textContent = "";
    try {
      await navigator.clipboard.writeText(message.textContent.trim());
      status.textContent = "영어 문구를 복사했어요.";
    } catch {
      details.open = true;
      status.textContent = "영어 문구를 선택해서 복사해 주세요.";
    }
  });
}
