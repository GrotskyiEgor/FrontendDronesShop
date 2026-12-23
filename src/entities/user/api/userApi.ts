
import { baseApi } from "../../../shared/api/baseApi";
import type { User } from "../model/types";

export const userApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getMe: builder.query<User, void>({
      query: () => ({
        url: "/auth/me",
        method: "GET",
      }),
      providesTags: ["Me"],
    }),
  }),
  overrideExisting: false,
});

export const { useGetMeQuery } = userApi;