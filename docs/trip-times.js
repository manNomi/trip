const storageKey = "trip.saigon-2026.times";
const localTime = /^(?:[01]\d|2[0-3]):[0-5]\d$/;

export function readTripTimes() {
  try {
    const stored = JSON.parse(localStorage.getItem(storageKey));
    return Object.fromEntries(Object.entries(stored || {}).filter(([, time]) => typeof time === "string" && localTime.test(time)));
  } catch {
    return {};
  }
}

export function writeTripTimes(changes) {
  try {
    localStorage.setItem(storageKey, JSON.stringify(changes));
    return true;
  } catch {
    return false;
  }
}
