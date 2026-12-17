import localFont from 'next/font/local'

export const headingFont = localFont({
  src: [
    {
      path: '../../_fonts/notoserifdisplay/notoserifdisplay-black.woff2',
      weight: '900',
      style: 'normal',
    },
    {
      path: '../../_fonts/notoserifdisplay/notoserifdisplay-blackitalic.woff2',
      weight: '900',
      style: 'italic',
    },
    {
      path: '../../_fonts/notoserifdisplay/notoserifdisplay-bold.woff2',
      weight: '700',
      style: 'normal',
    },
    {
      path: '../../_fonts/notoserifdisplay/notoserifdisplay-bolditalic.woff2',
      weight: '700',
      style: 'italic',
    },
    {
      path: '../../_fonts/notoserifdisplay/notoserifdisplay-extrabold.woff2',
      weight: '800',
      style: 'normal',
    },
    {
      path: '../../_fonts/notoserifdisplay/notoserifdisplay-extrabolditalic.woff2',
      weight: '800',
      style: 'italic',
    },
    {
      path: '../../_fonts/notoserifdisplay/notoserifdisplay-extralight.woff2',
      weight: '200',
      style: 'normal',
    },
    {
      path: '../../_fonts/notoserifdisplay/notoserifdisplay-extralightitalic.woff2',
      weight: '200',
      style: 'italic',
    },
    {
      path: '../../_fonts/notoserifdisplay/notoserifdisplay-italic.woff2',
      weight: '400',
      style: 'italic',
    },
    {
      path: '../../_fonts/notoserifdisplay/notoserifdisplay-light.woff2',
      weight: '300',
      style: 'normal',
    },
    {
      path: '../../_fonts/notoserifdisplay/notoserifdisplay-lightitalic.woff2',
      weight: '300',
      style: 'italic',
    },
    {
      path: '../../_fonts/notoserifdisplay/notoserifdisplay-medium.woff2',
      weight: '500',
      style: 'normal',
    },
    {
      path: '../../_fonts/notoserifdisplay/notoserifdisplay-mediumitalic.woff2',
      weight: '500',
      style: 'italic',
    },
    {
      path: '../../_fonts/notoserifdisplay/notoserifdisplay-regular.woff2',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../../_fonts/notoserifdisplay/notoserifdisplay-semibold.woff2',
      weight: '600',
      style: 'normal',
    },
    {
      path: '../../_fonts/notoserifdisplay/notoserifdisplay-semibolditalic.woff2',
      weight: '600',
      style: 'italic',
    },
    {
      path: '../../_fonts/notoserifdisplay/notoserifdisplay-thin.woff2',
      weight: '100',
      style: 'normal',
    },
    {
      path: '../../_fonts/notoserifdisplay/notoserifdisplay-thinitalic.woff2',
      weight: '100',
      style: 'italic',
    },
  ],
  // Only the files a page draws with are fetched. Preloading sends every one
  // listed here to every visitor before the page's own pictures.
  preload: false,
})
