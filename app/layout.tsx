import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hari Om Mishra — Java / Spring Boot / React",
  description: "Portfolio of Hari Om Mishra, Java Backend Developer: Spring Boot, REST APIs, React and Python AI projects.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
