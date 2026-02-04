import { http, HttpResponse, passthrough } from "msw";

export const handlers = [
  http.get("https://pokeapi.co/api/v2/*", () => passthrough()),
  http.get("/filters", () =>
    HttpResponse.json({
      filters: [1, 5, 10, 20, 50, 100],
    })
  ),
];
