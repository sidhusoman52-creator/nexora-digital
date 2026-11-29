
import "./globals.css";

export const metadata = {
  title: "Nexora Digital | Website & App Development",
  description:
    "Nexora Digital builds professional websites, mobile applications and custom software for businesses worldwide.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
             }
