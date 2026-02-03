import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { setupListeners } from "@reduxjs/toolkit/query";

export const api = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({ baseUrl: "https://pokeapi.co/api/v2/" }),
  endpoints: () => ({}),
});
