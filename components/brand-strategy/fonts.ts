// Brand Is YOU typography, loaded via next/font (self-hosted, no layout shift)
import { Anton, Caveat, Inter } from 'next/font/google'

export const anton = Anton({ subsets: ['latin'], weight: '400', variable: '--bs-font-display', display: 'swap' })
export const caveat = Caveat({ subsets: ['latin'], weight: ['500', '700'], variable: '--bs-font-script', display: 'swap' })
export const inter = Inter({ subsets: ['latin'], variable: '--bs-font-body', display: 'swap' })

export const brandFontVars = `${anton.variable} ${caveat.variable} ${inter.variable}`
