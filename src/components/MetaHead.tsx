import Head from 'next/head'
import React from 'react'
interface MetaCustomHeadProps {
  title?: string
  description: string
  ogImage?: string | null
  date?: string
  isWorkshop?: boolean
  isOffSummit?: boolean
}
export const MetaCustomHead = ({
  title,
  description,
  ogImage,
  date,
  isOffSummit,
  isWorkshop,
}: MetaCustomHeadProps) => {
  const metaTitle = title ? title : '1 Billion Followers Summit'
  const metaDescription = description
    ? description
    : "The 1 Billion Followers Summit is an unparalleled three-day experience, converging the world's top creators and industry experts for entertainment and professional growth."
  const metaImage = ogImage
    ? ogImage
    : 'https://www.1billionsummit.com/static/images/og-image.png?w=360&h=130'

  return (
    <Head>
      <meta name='viewport' content='width=device-width, initial-scale=1' />
      <title>{metaTitle}</title>
      {isOffSummit ? (
        <link rel='canonical' href={`https://1billionsummit.com/off-summit-events/${date}`} />
      ) : isWorkshop ? (
        <link rel='canonical' href={`https://1billionsummit.com/workshops/${date}`} />
      ) : null}
      <meta name='description' content={metaDescription} />
      <meta property='og:title' content={metaTitle} />
      <meta property='og:description' content={metaDescription} />
      <meta property='og:image' content={metaImage} />
      <meta property='og:type' content='Website' />
      <meta property='og:url' content='https://www.1billionsummit.com' />
      <meta name='twitter:card' content='summary' />
      <meta name='twitter:title' content={metaTitle} />
      <meta name='twitter:description' content={metaDescription} />
      <meta name='twitter:image' content={metaImage} />
    </Head>
  )
}
