import "./globals.css";
import Header from "./component/header";
import Footer from "./component/footer";

export const metadata = {
  title: "PAT Express",
  description: "Your trusted 3PL logistics partner in Australia.",
  icons: {
    icon: "/favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="h-full antialiased">
        <Header />

        <main>{children}</main>

        <Footer />
      </body>
    </html>
  );
}