/*eslint-disable @typescript-eslint/no-explicit-any */

export default class SessionStorageService {
  public static setItem(key: string, value: any): void {
    window.sessionStorage.setItem(key, value);
  }

  public static setUser(key: string, value: any): void {
    window.sessionStorage.setItem(key, value);
  }

  public static getUser(key: string): any {
    const item = window.sessionStorage.getItem(key);
    return item;
  }

  public static getItem(key: string): any {
    if (typeof window !== "undefined") {
      // Your client-side code that uses window goes here
      const item = window.sessionStorage.getItem(key);
      return item;
    }
  }

  public static removeItem(key: string) {
    window.sessionStorage.removeItem(key);
  }

  public static clear() {
    window.sessionStorage.clear();
  }
}
