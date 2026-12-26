import type { Metadata } from "next"
import MaduraiClient from "./MaduraiClient"

export const metadata: Metadata = {
  title: "Home Tuition in Madurai | 1-to-1 Home Tutors | UpEd",
  description:
    "Looking for home tuition in Madurai? UpEd provides personalised 1-to-1 home tuition for CBSE, State Board, ICSE and other school boards across Madurai. Talk to us today.",
  alternates: {
    canonical: "https://www.upedlearning.in/madurai",
  },
  openGraph: {
    title: "Home Tuition in Madurai | 1-to-1 Home Tutors | UpEd",
    description:
      "Looking for home tuition in Madurai? UpEd provides personalised 1-to-1 home tuition for CBSE, State Board, ICSE and other school boards across Madurai. Talk to us today.",
    url: "https://www.upedlearning.in/madurai",
    siteName: "UpEd Learning Solutions",
    type: "website",
    images: [
      {
        url: "/logos/uped-logo.png",
        width: 1200,
        height: 630,
        alt: "UpEd Home Tuition in Madurai",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Home Tuition in Madurai | 1-to-1 Home Tutors | UpEd",
    description:
      "Looking for home tuition in Madurai? UpEd provides personalised 1-to-1 home tuition for CBSE, State Board, ICSE and other school boards across Madurai. Talk to us today.",
    images: ["/logos/uped-logo.png"],
  },
}

export default function MaduraiPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "EducationalOrganization",
        "@id": "https://www.upedlearning.in/#organization",
        "name": "UpEd Learning Solutions",
        "url": "https://www.upedlearning.in",
        "logo": "https://www.upedlearning.in/logos/uped-logo.png",
        "description":
          "Personalised 1-to-1 home tuition and academic mentorship for school students in Madurai and Tamil Nadu.",
        "telephone": "+91 94435 94438",
        "email": "support@uped.in",
      },
      {
        "@type": "Service",
        "@id": "https://www.upedlearning.in/madurai#service",
        "name": "Home Tuition in Madurai",
        "provider": {
          "@id": "https://www.upedlearning.in/#organization",
        },
        "areaServed": {
          "@type": "City",
          "name": "Madurai",
          "containedInPlace": {
            "@type": "State",
            "name": "Tamil Nadu",
          },
        },
        "description":
          "Personalised 1-to-1 home tuition for school students across Madurai for CBSE, Tamil Nadu State Board, ICSE and other school boards.",
      },
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <MaduraiClient />
    </>
  )
}
