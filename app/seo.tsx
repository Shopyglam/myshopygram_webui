import { Metadata } from 'next'
import { siteMetadata } from '../data/siteMetadata'
import { PageSEOProps } from '@/core/interface/seoProps'

export function genPageMetadata({ title, description, image, ...rest }: PageSEOProps): Metadata {
  return {
    title: title ? {
      default: title,
      template: `%s | ${siteMetadata.title}`,
    } : `${siteMetadata.title}`,

    openGraph: {
      description: description || siteMetadata.description,
      url: './',
      siteName: siteMetadata.title,
      images: image ? [image] : [siteMetadata.socialBanner],
      locale: 'en_US',
      type: 'website',
    },

    keywords: 'shopyglam,reseller,products,reselling',

    metadataBase: new URL(siteMetadata.siteUrl),

    description: siteMetadata.description,

    alternates: {
      canonical: "./",
      types: {
        "application/rss+xml": `${siteMetadata.siteUrl}/feed.xml`,
      },
    },

    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },

    twitter: {
      title: title || siteMetadata.title,
      card: "summary_large_image",
      images: [siteMetadata.socialBanner],
    },

    ...rest,
  }
}