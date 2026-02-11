import { ui, defaultLang, type SupportedLanguage } from "./ui";

export { type SupportedLanguage };

export function getLangFromUrl(url: URL) {
  const [, lang] = url.pathname.split("/");
  if (lang in ui) return lang as keyof typeof ui;
  return defaultLang;
}

export function useTranslations(lang: SupportedLanguage) {
  return function t(key: keyof (typeof ui)[typeof defaultLang]) {
    return ui[lang][key] || ui[defaultLang][key];
  };
}

export function getVideoSuffix(lang: SupportedLanguage) {
  return lang.includes("zh") ? "-zh" : "-en";
}
