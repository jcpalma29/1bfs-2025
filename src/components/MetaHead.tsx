import Head from 'next/head'
import React from 'react'
interface MetaCustomHeadProps {
  title?: string
  description: string
}
export const MetaCustomHead = ({title, description}: MetaCustomHeadProps) => {
  return (
    <Head>
      <meta name='viewport' content='width=device-width, initial-scale=1' />
      <title>{title}</title>
      <meta name='description' content={description} />
    </Head>
  )
}
