export const DEFAULT_LOCALE = "pt-BR";
export const SUPPORTED_LOCALES = ["pt-BR", "en-US"] as const;
export const LOCALE_COOKIE_NAME = "NEXT_LOCALE";

export function isValidLocale(
  value: unknown,
): value is (typeof SUPPORTED_LOCALES)[number] {
  return (
    typeof value === "string" &&
    (SUPPORTED_LOCALES as readonly string[]).includes(value)
  );
}
