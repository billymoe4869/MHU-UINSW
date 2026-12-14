import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";


const heading = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-heading"

})


const body = Inter({
  subsets: ["latin"],
  variable: "--font-body",
})

export const metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://mhuuinsw.com",
  ),
  title: {
    default: "HMPS MHU UINSW | Manajemen Haji dan Umrah",
    template: "%s | HMPS MHU UINSW",
  },
  description:
    "Situs resmi HMPS Manajemen Haji dan Umrah UIN Syekh Wasil Kediri. Temukan berita, kegiatan, pengumuman, dan informasi kepengurusan.",
  applicationName: "HMPS MHU UINSW",
  keywords: [
    "HMPS MHU",
    "Manajemen Haji dan Umrah",
    "UIN Syekh Wasil Kediri",
    "berita mahasiswa",
    "kegiatan mahasiswa",
    "kepengurusan HMPS",
  ],
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: "HMPS MHU UINSW",
    title: "HMPS MHU UINSW | Manajemen Haji dan Umrah",
    description:
      "Situs resmi HMPS Manajemen Haji dan Umrah UIN Syekh Wasil Kediri. Temukan berita, kegiatan, pengumuman, dan informasi kepengurusan.",
  },
  twitter: {
    card: "summary",
    title: "HMPS MHU UINSW | Manajemen Haji dan Umrah",
    description:
      "Situs resmi HMPS Manajemen Haji dan Umrah UIN Syekh Wasil Kediri. Temukan berita, kegiatan, pengumuman, dan informasi kepengurusan.",
  },
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/android-chrome-192x192.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
  manifest: '/site.webmanifest',
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="id"
      className={`${heading.variable} ${body.variable} h-full antialiased`}
    >
      <body className="min-h-full">
        {children}
      </body>
    </html>
  );
}
