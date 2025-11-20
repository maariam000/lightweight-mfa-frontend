import axios from "axios";
import SessionStorageService from "./SessionStorage";

export const setAuthToken = () => {
  const token = SessionStorageService.getItem("app-token");
  if (token) {
    axios.defaults.headers.common.Authorization = `Bearer ${token}`;
  } else {
    delete axios.defaults.headers.common.Authorization;
  }
};

export const getAuthToken = () => {
  return SessionStorageService.getItem("app-token");
};

export async function setCookieToken(data: any) {
  let d = new Date();
  d.setTime(d.getTime() + 1 * 1440 * 60 * 60 * 1000);
  let expires = "expires=" + d.toUTCString();
  document.cookie = `app-token=${data?.token};${expires};path=/`;
}

export function deleteCookieToken() {
  document.cookie = `app-token="";expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/`;
}
