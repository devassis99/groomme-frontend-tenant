import { afterEach, describe, expect, it } from "vitest";
import { detectLocale } from "./index";

const STORAGE_KEY = "groomme-tenant-locale";

afterEach(() => {
  window.localStorage.clear();
  window.history.replaceState(null, "", "/");
});

describe("detectLocale", () => {
  it("opens in an invite link's ?lang=, keeps it for the rest of signup, and takes it off the address", () => {
    window.history.replaceState(null, "", "/join/tok?lang=pt-BR&utm=wa");

    expect(detectLocale().code).toBe("pt-BR");
    // Saved, so it survives the trip to Stripe's checkout and back…
    expect(window.localStorage.getItem(STORAGE_KEY)).toBe("pt-BR");
    // …and gone from the URL, so picking another language later isn't
    // overridden by it on reload.
    expect(window.location.pathname).toBe("/join/tok");
    expect(window.location.search).toBe("?utm=wa");
  });

  it("lets the link's language win over one chosen on this device before", () => {
    window.localStorage.setItem(STORAGE_KEY, "fr");
    window.history.replaceState(null, "", "/join/tok?lang=es");
    expect(detectLocale().code).toBe("es");
  });

  it("matches a regional code to the language it has", () => {
    window.history.replaceState(null, "", "/join/tok?lang=ar-SA");
    expect(detectLocale().code).toBe("ar");
  });

  it("ignores a language it doesn't have, and still tidies the address", () => {
    window.localStorage.setItem(STORAGE_KEY, "fr");
    window.history.replaceState(null, "", "/join/tok?lang=xx");
    expect(detectLocale().code).toBe("fr");
    expect(window.location.search).toBe("");
    expect(window.localStorage.getItem(STORAGE_KEY)).toBe("fr");
  });

  it("goes by the saved choice when the address has no ?lang=", () => {
    window.localStorage.setItem(STORAGE_KEY, "ar");
    expect(detectLocale().code).toBe("ar");
  });
});
