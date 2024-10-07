import {Html, Head, Main, NextScript} from 'next/document'

export default function Document() {
  return (
    <Html lang='en'>
      <Head>
        <meta property='og:title' content='1 Billion Followers Summit' />
        <meta
          property='og:description'
          content="The 1 Billion Followers Summit is an unparalleled three-day experience, converging the world's top creators and industry experts for entertainment and professional growth."
        />
        <meta
          property='og:image'
          content='https://https://www.1billionsummit.com/static/images/og-image.png'
        />
        <meta property='og:type' content='Website' />
        <meta property='og:url' content='https://https://www.1billionsummit.com' />
        <meta name='twitter:card' content='summary' />
        <meta name='twitter:title' content='1 Billion Followers Summit' />
        <meta
          name='twitter:description'
          content="The 1 Billion Followers Summit is an unparalleled three-day experience, converging the world's top creators and industry experts for entertainment and professional growth."
        />
        <meta
          name='twitter:image'
          content='https://https://www.1billionsummit.com/static/images/og-image.png'
        />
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
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  )
}
