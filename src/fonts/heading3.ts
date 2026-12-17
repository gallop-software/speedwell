import localFont from 'next/font/local'

export const heading3Font = localFont({
  src: [
    {
      path: '../../_fonts/brownsugar/brownsugar.woff2',
      weight: '400',
      style: 'normal',
    },
  ],
  // Only the files a page draws with are fetched. Preloading sends every one
  // listed here to every visitor before the page's own pictures.
  preload: false,
})
