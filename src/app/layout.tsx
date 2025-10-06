// app/layout.tsx
export const metadata = {
  title: "THTD Preview",
  description: "Thailand Health & Travel Destination",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
