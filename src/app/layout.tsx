import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI ScienceVerse — Interactive STEM Learning Platform",
  description:
    "Final Year Project: An interactive browser-based STEM learning platform featuring a 3D Cell Explorer, Physics Lab Simulator, Data Structures Visualizer, and AI Study Tutor.",
  keywords:
    "AI ScienceVerse, Final Year Project, STEM learning platform, 3D cell explorer, physics simulator, data structures visualizer, interactive education",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-50 text-slate-900">
        {children}
      </body>
    </html>
  );
}
