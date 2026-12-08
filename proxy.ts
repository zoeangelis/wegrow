import { match } from '@formatjs/intl-localematcher'
import Negotiator from 'negotiator'
import { NextRequest, NextResponse } from 'next/server'

const locales = ['en', 'de'] as const
const defaultLocale = 'en'

function getLocale(request: NextRequest) {
  const languages = new Negotiator({ headers: { 'accept-language': request.headers.get('accept-language') ?? '' } }).languages()
  return match(languages, locales, defaultLocale)
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl
  const hasLocale = locales.some((locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`))
  if (hasLocale) return NextResponse.next()
  const url = request.nextUrl.clone()
  url.pathname = `/${getLocale(request)}${pathname === '/' ? '' : pathname}`
  return NextResponse.redirect(url)
}

export const config = { matcher: ['/((?!_next|api|.*\\..*).*)'] }

export type Locale = (typeof locales)[number]
export const supportedLocales = locales
