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
  )
}
