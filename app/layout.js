import "./globals.css";

export const metadata = {
  title: "Build Your Own AI Apps in 3 Simple Steps",
  description:
    "I built these AI apps without any coding or downloading external apps. All apps in a single place. Get the complete video guide, 6 PDF guides and ready-made prompts.",
  openGraph: {
    title: "Build Your Own AI Apps in 3 Simple Steps",
    description:
      "No coding. No external apps to download. All your apps in a single place.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
