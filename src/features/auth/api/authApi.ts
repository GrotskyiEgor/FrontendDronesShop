import { baseApi } from "../../../shared/api/baseApi";
import type { User } from "../../../entities/user/model/types";

type RegisterRequest = { 
  firstName: string;
  email: string;
  password: string;
  confirmPassword: string;
};

type LoginRequest = { email: string; password: string };

type ConfirmRequest = { token: string};


const authApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    register: builder.mutation<User, RegisterRequest>({
      query: (data) => ({
        url: "/auth/register",
        method: "POST",
        body: data,
      }),
    }),
    login: builder.mutation<void, LoginRequest>({
      query: (data) => ({
        url: "/auth/login",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Me"],
    }),
    verifyEmail: builder.mutation<void, ConfirmRequest>({
      query: (data) => ({
        url: "/auth/verify-email",
        method: "POST",
        body: data,
      })
    }),
  }),
});

export const { useRegisterMutation, useLoginMutation, useVerifyEmailMutation } = authApi;