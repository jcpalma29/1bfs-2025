import Head from 'next/head'
import React from 'react'
interface MetaCustomHeadProps {
  ogTitle?: string
  ogDescription: string
  ogImage?: string | null
}
export const MetaCustomHead = ({ogTitle, ogDescription, ogImage}: MetaCustomHeadProps) => {
  const title = ogTitle ? ogTitle : '1 Billion Followers Summit'
  const description = ogDescription
    ? ogDescription
    : "The 1 Billion Followers Summit is an unparalleled three-day experience, converging the world's top creators and industry experts for entertainment and professional growth."
  const image = ogImage ? ogImage : 'https://www.1billionsummit.com/static/images/og-image.png'

  return (
    <Head>
      <meta name='viewport' content='width=device-width, initial-scale=1' />
      <meta property='og:title' content={title} />
      <meta property='og:description' content={description} />
      <meta property='og:image' content={image} />
      <meta property='og:type' content='Website' />
      <meta property='og:url' content='https://www.1billionsummit.com' />
      <meta name='twitter:card' content='summary' />
      <meta name='twitter:title' content={title} />
      <meta name='twitter:description' content={description} />
      <meta name='twitter:image' content={image} />
    </Head>
  )
}
