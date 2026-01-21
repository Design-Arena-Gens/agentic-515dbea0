import './globals.css';

export const metadata = {
  title: 'Nike | Move Forward',
  description: 'Discover Nike footwear, apparel, and experiences engineered for athletes and dreamers alike.'
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
