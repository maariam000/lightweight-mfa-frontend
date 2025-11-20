import { RootState } from "@/store";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {
  BaseQueryFn,
  createApi,
  FetchArgs,
  fetchBaseQuery,
  FetchBaseQueryError,
} from "@reduxjs/toolkit/query/react";
import axios, { AxiosError } from "axios";
import authBuilder from "./authBuilder";
import { UserDetails } from "@/types";
import SessionStorageService from "@/utils/SessionStorage";
import { deleteCookieToken, getAuthToken, setAuthToken } from "@/utils";

export interface InitialState {
  phoneNumber: string;
  email: string;
  password: string;
  token: string;
  authenticatedUser: UserDetails;
  isAuth: boolean;
  loading: boolean;
}

let initialState: InitialState = {
  phoneNumber: "",
  email: "",
  password: "",
  token: "",
  authenticatedUser: {} as UserDetails,
  isAuth: false,
  loading: false,
};

// Get logged in user profile details
export const getUserAsync = createAsyncThunk(
  "auth/getUser",
  async (_, { rejectWithValue }) => {
    setAuthToken();
    try {
      const res = await axios.get(`http://localhost:8080/`);
      return res.data;
    } catch (err: any) {
      if (err.response.status === 401) {
        SessionStorageService.clear();
        deleteCookieToken();
        window.location.href = "/login";
      }
      return rejectWithValue(err);
    }
  }
);

const baseQuery = fetchBaseQuery({
  baseUrl: "http://localhost:8080/",
  prepareHeaders: (headers) => {
    const token = getAuthToken();
    if (token) {
      headers.set("authorization", `Bearer ${token}`);
    }
    headers.set("Device-Bypass", "web");
    return headers;
  },
});

const baseQueryWithReauth: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, api, extraOptions) => {
  let result = await baseQuery(args, api, extraOptions);

  if (result.error && result.error.status === 401) {
    api.dispatch(logout());
  }
  return result;
};

export const authApi = createApi({
  reducerPath: "authApi",
  baseQuery: baseQueryWithReauth,
  endpoints: (builder) => ({
    loginUser: builder.mutation({
      query: (body) => ({
        url: "auth/login",
        method: "POST",
        body,
      }),
    }),
    registerUser: builder.mutation({
      query: (body) => ({
        url: "auth/signup",
        method: "POST",
        body,
      }),
    }),
    verifyLoginOTP: builder.mutation({
      query: (body) => ({
        url: "auth/verify-login-user",
        method: "POST",
        body,
      }),
    }),
    verifiyAccountOTP: builder.mutation({
      query: (body) => ({
        url: "auth/verify",
        method: "POST",
        body,
      }),
    }),
  }),
});

export const {
  useLoginUserMutation,
  useRegisterUserMutation,
  useVerifiyAccountOTPMutation,
  useVerifyLoginOTPMutation,
} = authApi;

export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    login: (state = initialState, action) => {
      const { token } = action.payload;
      state.token = token;
      state.isAuth = true;
    },

    logout: (state) => {
      state.token = "";
      state.isAuth = false;
      SessionStorageService.clear();
      deleteCookieToken();
      window.location.href = "/login";
    },
  },
  extraReducers(builder) {
    authBuilder(builder);
  },
});

export const { login, logout } = authSlice.actions;
export const selectAuth = (state: RootState) =>
  (state as any).auth as InitialState;
export const authenticatedUser = (state: RootState) =>
  ((state as any).auth as InitialState).authenticatedUser;

export default authSlice.reducer;
