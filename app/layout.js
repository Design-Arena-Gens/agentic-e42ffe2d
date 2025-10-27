import "./globals.css";

export const metadata = {
  title: "Understanding the MERN Stack",
  description:
    "Learn what the MERN stack is, how its technologies fit together, and why developers choose it for full-stack JavaScript applications."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
