import "./globals.css";

export const metadata = {
  title: "Saffron Table | Modern Indian Kitchen",
  description: "A modern Indian kitchen serving soulful food, made with love."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
