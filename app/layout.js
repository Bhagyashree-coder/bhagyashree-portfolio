import "./globals.css";

export const metadata = {
  title: "Bhagyashree Thombe — Software Engineer",
  description:
    "Portfolio of Bhagyashree Thombe — IT Engineer crafting robust Java web systems with clean architecture and meaningful user experiences.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
