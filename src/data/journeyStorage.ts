import { useSyncExternalStore } from "react";
import { places } from "./demo";

type Stop = { id: string; visited: boolean };
type Journey = { favorites: string[]; stops: Stop[] };

const key = "malljoy.visitor-journey.v1";
const listeners = new Set<() => void>();
const validId = (id: string) => places.some((place) => place.id === id);

function read(): Journey {
  try {
    const parsed = JSON.parse(localStorage.getItem(key) ?? "{}");
    return {
      favorites: [...new Set<string>(Array.isArray(parsed.favorites)
        ? parsed.favorites.filter((id: unknown) => typeof id === "string" && validId(id)) : [])],
      stops: Array.isArray(parsed.stops) ? parsed.stops.filter(
        (stop: Stop) => stop && validId(stop.id) && typeof stop.visited === "boolean",
      ) : [],
    };
  } catch {
    return { favorites: [], stops: [] };
  }
}

let current = read();
function notify() {
  listeners.forEach((listener) => listener());
}
function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
}
window.addEventListener("storage", (event) => {
  if (event.key === key || event.key === null) {
    current = read();
    notify();
  }
});

function update(next: Journey) {
  current = next;
  try { localStorage.setItem(key, JSON.stringify(current)); } catch {
    // The current tab remains usable when browser storage is unavailable.
  }
  notify();
}
export function useJourney() {
  return useSyncExternalStore(subscribe, () => current);
}
export function toggleFavorite(id: string) {
  const favorites = current.favorites.includes(id)
    ? current.favorites.filter((item) => item !== id) : [...current.favorites, id];
  update({ ...current, favorites });
}
export function addStops(ids: string[]) {
  const additions = [...new Set(ids)].filter((id) =>
    validId(id) && !current.stops.some((stop) => stop.id === id));
  update({ ...current, stops: [...current.stops, ...additions.map((id) => ({ id, visited: false }))] });
}
export function toggleVisited(id: string) {
  update({ ...current, stops: current.stops.map((stop) =>
    stop.id === id ? { ...stop, visited: !stop.visited } : stop) });
}
export function removeStop(id: string) {
  update({ ...current, stops: current.stops.filter((stop) => stop.id !== id) });
}
export function moveStop(index: number, offset: number) {
  const target = index + offset;
  const stops = [...current.stops];
  if (target < 0 || target >= stops.length || !stops[index]) return;
  [stops[index], stops[target]] = [stops[target], stops[index]];
  update({ ...current, stops });
}
