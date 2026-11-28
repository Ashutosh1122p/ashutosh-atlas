
import "./globals.css";

export const metadata = {
  title: "Ashutosh Prajapati | The Engineering Atlas",
  description:
    "Explore the engineering portfolio of Ashutosh Prajapati, a Computer Science student focused on Full Stack Development, AI/ML and building solutions to real-world problems.",

  keywords: [
    "Ashutosh Prajapati",
    "Full Stack Developer",
    "Software Developer",
    "MERN Stack Developer",
    "React Developer",
    "AI ML",
    "Computer Science Student",
    "Software Developer Intern",
    "Engineering Portfolio",
  ],

  authors: [{ name: "Ashutosh Prajapati" }],
  creator: "Ashutosh Prajapati",

  openGraph: {
    title: "Ashutosh Prajapati | The Engineering Atlas",
    description:
      "Building intelligent systems, scalable applications and technology for real-world problems.",
    type: "website",
    locale: "en_IN",
    siteName: "The Engineering Atlas",
  },

  twitter: {
    card: "summary_large_image",
    title: "Ashutosh Prajapati | The Engineering Atlas",
    description:
      "Full Stack Development, AI/ML and engineering projects.",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
