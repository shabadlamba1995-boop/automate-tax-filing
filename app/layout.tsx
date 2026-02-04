import "./globals.css";

export const metadata = {
  title: "Ontario Tax Filing Automation",
  description:
    "Automate tax filing for employed individuals in Ontario with a guided, compliant workflow."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
