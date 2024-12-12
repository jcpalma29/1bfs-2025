/* eslint-disable no-use-before-define */

import {Html, Head, Main, NextScript} from 'next/document'
import Script from 'next/script'

export default function Document() {
  return (
    <Html lang='en'>
      <Head>
        <link rel='shortcut icon' href='/favicon.ico' type='image/x-icon' />
        <link rel='apple-touch-icon' href='/apple-touch-icon.png' />
        <link rel='apple-touch-icon' sizes='57x57' href='/apple-touch-icon-57x57.png' />
        <link rel='apple-touch-icon' sizes='72x72' href='/apple-touch-icon-72x72.png' />
        <link rel='apple-touch-icon' sizes='76x76' href='/apple-touch-icon-76x76.png' />
        <link rel='apple-touch-icon' sizes='114x114' href='/apple-touch-icon-114x114.png' />
        <link rel='apple-touch-icon' sizes='120x120' href='/apple-touch-icon-120x120.png' />
        <link rel='apple-touch-icon' sizes='144x144' href='/apple-touch-icon-144x144.png' />
        <link rel='apple-touch-icon' sizes='152x152' href='/apple-touch-icon-152x152.png' />
        <link rel='apple-touch-icon' sizes='180x180' href='/apple-touch-icon-180x180.png' />
        {/* <Script
          src='https://embeddables.p.mbirdcdn.net/v1/web-components.es.js'
          strategy='afterInteractive'
          type='module'
        /> */}
      </Head>
      <body>
        <Main />
        <NextScript />
        <div>
          {/* <messagebird-chat
            project-id='ee6d43e6-e47f-4501-a93b-3c215d5f33d5'
            workspace-id='3cd12c83-660c-410c-bc59-f6cd45380807'
          ></messagebird-chat> */}
        </div>
      </body>
    </Html>
  )
}
