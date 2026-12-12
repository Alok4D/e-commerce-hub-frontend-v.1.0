import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import Cookies from "js-cookie";
import type { AuthState, IUser } from "@/lib/types/auth";

const initialState: AuthState = {
  user: null,
  token: null,
  isAuthenticated: false,
  isHydrated: false,
};

const clearPersistedAuth = () => {
  Cookies.remove("accessToken", { path: "/" });
  Cookies.remove("userRole", { path: "/" });
  if (typeof window !== "undefined") {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("user");
  }
};

export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    hydrateAuth: (state) => {
      if (typeof window === "undefined") {
        state.isHydrated = true;
        return;
      }

      try {
        const token =
          Cookies.get("accessToken") || localStorage.getItem("accessToken");
        const storedUser = localStorage.getItem("user");
        const parsedUser = storedUser ? (JSON.parse(storedUser) as IUser) : null;

        if (token && parsedUser) {
          state.token = token;
          state.user = parsedUser;
          state.isAuthenticated = true;
        } else {
          state.token = null;
          state.user = null;
          state.isAuthenticated = false;
        }
      } catch {
        clearPersistedAuth();
        state.token = null;
        state.user = null;
        state.isAuthenticated = false;
      } finally {
        state.isHydrated = true;
      }
    },

    setUser: (
      state,
      action: PayloadAction<{ user: IUser; token: string }>
    ) => {
      const { user, token } = action.payload;
      state.user = user;
      state.token = token;
      state.isAuthenticated = true;
      state.isHydrated = true;

      Cookies.set("accessToken", token, { expires: 7, path: "/" });
      Cookies.set("userRole", user.role, { expires: 7, path: "/" });
      if (typeof window !== "undefined") {
        localStorage.setItem("accessToken", token);
        localStorage.setItem("user", JSON.stringify(user));
      }
    },

    updateUser: (state, action: PayloadAction<Partial<IUser>>) => {
      if (state.user) {
        state.user = { ...state.user, ...action.payload };
        if (typeof window !== "undefined") {
          localStorage.setItem("user", JSON.stringify(state.user));
        }
      }
    },

    logOut: (state) => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      state.isHydrated = true;
      clearPersistedAuth();
    },
  },
});

export const { hydrateAuth, setUser, updateUser, logOut } = authSlice.actions;

export default authSlice.reducer;
