import Head from 'next/head'
import React from 'react'
interface MetaCustomHeadProps {
  title?: string
  description: string
  image?: string
}
export const MetaCustomHead = ({title, description, image}: MetaCustomHeadProps) => {
  return (
    <Head>
      <meta name='viewport' content='width=device-width, initial-scale=1' />
      <meta property='og:title' content={title} />
      <meta property='og:description' content={description} />
      <meta
        property='og:image'
        content={image ? image : 'https://www.1billionsummit.com/static/images/og-image.png'}
      />
      <meta property='og:type' content='Website' />
      <meta property='og:url' content='https://www.1billionsummit.com' />
      <meta name='twitter:card' content='summary' />
      <meta name='twitter:title' content='1 Billion Followers Summit' />
      <meta
        name='twitter:description'
        content="The 1 Billion Followers Summit is an unparalleled three-day experience, converging the world's top creators and industry experts for entertainment and professional growth."
      />
      <meta
        name='twitter:image'
        content='https://www.1billionsummit.com/static/images/og-image.png'
      />
    </Head>
  )
}
