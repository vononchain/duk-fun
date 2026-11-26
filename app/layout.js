// Required by Next.js. The real site is the static HTML in /public.
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
