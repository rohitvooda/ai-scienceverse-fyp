import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI ScienceVerse — Interactive STEM Lab Notebook",
  description:
    "An interactive browser-based learning handbook covering Cell Biology, Classical Mechanics, and Data Structures with live simulations, flashcards, and quizzes.",
  keywords:
    "AI ScienceVerse, STEM learning, 3D cell explorer, physics simulator, data structures visualizer, interactive textbook",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#ffffff] text-[#111827]">
        {children}
      </body>
    </html>
  );
}
