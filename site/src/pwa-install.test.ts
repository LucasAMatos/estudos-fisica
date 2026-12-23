import { describe, expect, it } from 'vitest'
import { deveMostrarDicaIos, ehIos } from './pwa-install'

const IPHONE_SAFARI =
  'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1'
const IPAD_SAFARI =
  'Mozilla/5.0 (iPad; CPU OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1'
const MAC_SAFARI =
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Safari/605.1.15'
const ANDROID_CHROME =
  'Mozilla/5.0 (Linux; Android 14; Pixel 5) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Mobile Safari/537.36'
const IPHONE_CHROME =
  'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) CriOS/120.0 Mobile/15E148 Safari/604.1'

describe('dica de instalação do PWA no iOS', () => {
  it('reconhece iPhone, iPad e iPadOS que se passa por Mac', () => {
    expect(ehIos(IPHONE_SAFARI)).toBe(true)
    expect(ehIos(IPAD_SAFARI)).toBe(true)
    expect(ehIos(MAC_SAFARI, 5)).toBe(true)
    expect(ehIos(MAC_SAFARI, 0)).toBe(false)
    expect(ehIos(ANDROID_CHROME)).toBe(false)
  })

  it('mostra no Safari do iOS fora do modo standalone', () => {
    expect(
      deveMostrarDicaIos({
        userAgent: IPHONE_SAFARI,
        standalone: false,
        dispensado: false,
      }),
    ).toBe(true)
  })

  it('não mostra já instalado, dispensado ou em outro sistema', () => {
    expect(
      deveMostrarDicaIos({ userAgent: IPHONE_SAFARI, standalone: true, dispensado: false }),
    ).toBe(false)
    expect(
      deveMostrarDicaIos({ userAgent: IPHONE_SAFARI, standalone: false, dispensado: true }),
    ).toBe(false)
    expect(
      deveMostrarDicaIos({ userAgent: ANDROID_CHROME, standalone: false, dispensado: false }),
    ).toBe(false)
    expect(
      deveMostrarDicaIos({ userAgent: IPHONE_CHROME, standalone: false, dispensado: false }),
    ).toBe(false)
  })
})
