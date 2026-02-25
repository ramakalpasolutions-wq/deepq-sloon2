import clsx from "clsx";

export function cn(...args) {
  return clsx(...args);
}

export function getInitials(name = "") {
  return name.split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase();
}

export function formatWait(wait) {
  if (!wait || wait === "0 min") return "In Service";
  return wait;
}
