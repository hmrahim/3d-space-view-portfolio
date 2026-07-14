import "./globals.css";

export const metadata = {
  title: "HM Rahim | Solar System Developer Portfolio",
  description: "An interactive, 3D orbiting solar system developer portfolio showcasing full stack projects and experience.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
