import "./globals.css";

export const metadata = {
  title: "UNSW Glorious Careers",
  description:
    "An app that suggests the 5 perfect careers for you that you never knew you needed.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
