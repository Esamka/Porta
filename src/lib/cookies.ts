import Cookies from "js-cookie";

export const setAuthToken = (token: string) => {
  Cookies.set("auth_token", token, { expires: 1, secure: true });
};

export const getAuthToken = () => Cookies.get("auth_token");

export const clearAuthToken = () => Cookies.remove("auth_token");
