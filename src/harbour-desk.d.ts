import type { DetailedHTMLProps, HTMLAttributes } from 'react'

/** The locally served Vancouver harbour desk web component from public/harbour-desk.js. */
declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      'harbour-desk': DetailedHTMLProps<HTMLAttributes<HTMLElement>, HTMLElement> & {
        night?: '' | boolean
        rain?: '' | boolean
        still?: '' | boolean
      }
    }
  }
}
