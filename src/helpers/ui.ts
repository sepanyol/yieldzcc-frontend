export function getUiLang() {
  const defaultLang = "en-US";

  // if (typeof window === "undefined") return defaultLang;

  // if (!!navigator && !!navigator.language) return navigator.language;
  // else if (!!navigator && !!navigator.languages && !!navigator.languages[0])
  //   return navigator.languages[0];

  return defaultLang;
}
