import { readTripTimes } from "./trip-times.js";

const changes = readTripTimes();

for (const clock of document.querySelectorAll("[data-booking-clock]")) {
  clock.textContent = changes[clock.dataset.bookingClock] ?? clock.textContent;
}

for (const entry of document.querySelectorAll("[data-booking]")) {
  const button = entry.querySelector("[data-copy-booking]");
  const details = entry.querySelector("details");
  const message = details.querySelector("p");
  const status = entry.querySelector("[role='status']");
  const clock = entry.querySelector("time");
  const time = changes[entry.dataset.booking];

  if (time) {
    const original = clock.dateTime.slice(11, 16);
    clock.dateTime = clock.dateTime.replace(`T${original}`, `T${time}`);
    clock.textContent = clock.textContent.replace(original, time);
    message.textContent = message.textContent.replace(`at ${original} local time`, `at ${time} local time`);

    const email = entry.querySelector('a[href^="mailto:"]');
    if (email) {
      const [address, query] = email.getAttribute("href").split("?");
      const subject = new URLSearchParams(query).get("subject");
      email.href = `${address}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message.textContent)}`;
    }
  }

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
