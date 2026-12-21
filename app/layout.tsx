import './globals.css';
export default function Layout({ children }) {
  return <html lang="en"><head><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Rye&family=Barlow:wght@400;700&display=swap"/><link rel="icon" href="/possum.jpg"/></head><body>{children}</body></html>;
}
