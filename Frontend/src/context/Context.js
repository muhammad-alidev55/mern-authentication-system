import { createContext } from "react";

// { isAuthenticated, setIsAuthenticated, user, setUser, authLoading }
export const Context = createContext({
  isAuthenticated: false,
  setIsAuthenticated: () => {},
  user: null,
  setUser: () => {},
  authLoading: true,
});
