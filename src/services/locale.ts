"use server";

import { cookies } from "next/headers";

import { isValidLocale, LOCALE_COOKIE_NAME } from "../config";
import { Locale } from "../types";

export const setUserLocale = async (locale: Locale) => {
  if (!isValidLocale(locale)) {
    return;
  }

  const requestCookies = await cookies();
  requestCookies.set(LOCALE_COOKIE_NAME, locale, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
  });
};
