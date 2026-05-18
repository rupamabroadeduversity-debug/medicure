import "./globals.css";

export const metadata = {
  title: "Medicure Pet Clinic Concept Mockup",
  description:
    "A responsive static homepage concept for Medicure Pet Clinic by Pantechsoft.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full flex flex-col [font-family:var(--font-body)]">
        {children}
      </body>
    </html>
  );
}
