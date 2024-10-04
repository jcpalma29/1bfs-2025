import Head from 'next/head'
import React from 'react'
interface MetaCustomHeadProps {
  title?: string
  description: string
}
export const MetaCustomHead = ({description}: MetaCustomHeadProps) => {
  return (
    <Head>
      <meta name='viewport' content='width=device-width, initial-scale=1' />
      <title>
        1 Billion Followers Summit - Sponsors - Exhibitors - Apply as a speaker - 1B Pitches
      </title>
      <meta name='description' content={description} />
    </Head>
    // <Head>
    //   <meta name='description' content='1BS' />
    //   <meta name='og:title' content='1BillionSummit' />
    //   <title>1 Billion Summit</title>

    //   {/* TODO: Change the images */}
    //   {/* <link rel='icon' href='/apple-touch-icon-16x16.png' />
    //   <link rel='apple-touch-icon-precomposed' sizes='57x57' href='/apple-touch-icon-57x57.png' />
    //   <link
    //     rel='apple-touch-icon-precomposed'
    //     sizes='114x114'
    //     href='/apple-touch-icon-114x114.png'
    //   />
    //   <link rel='apple-touch-icon-precomposed' sizes='76x76' href='/apple-touch-icon-76x76.png' />
    //   <link rel='apple-touch-icon-precomposed' sizes='72x72' href='/apple-touch-icon-72x72.png' />
    //   <link
    //     rel='apple-touch-icon-precomposed'
    //     sizes='144x144'
    //     href='/apple-touch-icon-144x144.png'
    //   />
    //   <link rel='apple-touch-icon-precomposed' sizes='60x60' href='/apple-touch-icon-60x60.png' />
    //   <link
    //     rel='apple-touch-icon-precomposed'
    //     sizes='120x120'
    //     href='/apple-touch-icon-120x120.png'
    //   />
    //   <link rel='apple-touch-icon-precomposed' sizes='76x76' href='/apple-touch-icon-76x76.png' />
    //   <link
    //     rel='apple-touch-icon-precomposed'
    //     sizes='152x152'
    //     href='/apple-touch-icon-152x152.png'
    //   />
    //   <link rel='icon' type='image/png' href='/apple-touch-icon-196x196.png' sizes='196x196' />
    //   <link rel='icon' type='image/png' href='/apple-touch-icon-96x96.png' sizes='96x96' />
    //   <link rel='icon' type='image/png' href='/apple-touch-icon-32x32.png' sizes='32x32' />
    //   <link rel='icon' type='image/png' href='/apple-touch-icon-16x16.png' sizes='16x16' />
    //   <link rel='icon' type='image/png' href='/apple-touch-icon-128x128.png' sizes='128x128' />
    //   <meta name='msapplication-TileImage' content='mstile-144x144.png' />
    //   <meta name='msapplication-square70x70logo' content='mstile-70x70.png' />
    //   <meta name='msapplication-square150x150logo' content='mstile-150x150.png' />
    //   <meta name='msapplication-wide310x150logo' content='mstile-310x150.png' />
    //   <meta name='msapplication-square310x310logo' content='mstile-310x310.png' /> */}
    // </Head>
  )
}
