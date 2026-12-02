export type LocaleCode =
  | "ar"
  | "de"
  | "en"
  | "es"
  | "fr"
  | "hi"
  | "id"
  | "it"
  | "ja"
  | "ko"
  | "pt-BR"
  | "ru"
  | "sw"
  | "tr"
  | "vi"
  | "zh-CN";

export interface Language {
  code: LocaleCode;
  htmlLang: string;
  name: string;
  direction: "ltr" | "rtl";
}

export type TranslationKey =
  | "aboutMe"
  | "myProjects"
  | "techBlog"
  | "socialBlog"
  | "contactMe"
  | "openMenu"
  | "closeMenu"
  | "selectLanguage"
  | "switchToLight"
  | "switchToDark"
  | "scrollToTop"
  | "whoAmI"
  | "manifesting"
  | "ideasInto"
  | "applications"
  | "startConversation"
  | "seeMyWork"
  | "yearsShipping"
  | "about"
  | "aboutSiro"
  | "work"
  | "siroAtWork"
  | "projects"
  | "siroOnProjects"
  | "viewAllProjects"
  | "contact"
  | "letsTalk"
  | "name"
  | "email"
  | "subject"
  | "message"
  | "newAppIdea"
  | "messagePlaceholder"
  | "sending"
  | "sendMessage"
  | "contactSuccess"
  | "allProjects"
  | "projectIntro"
  | "githubProfile"
  | "sourceCode"
  | "builtBy"
  | "availableOn"
  | "getAppToday"
  | "freeOffline"
  | "appPreview"
  | "metaDescription";

export type Translations = Record<TranslationKey, string>;
