import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI ScienceVerse — Interactive STEM Learning Platform",
  description:
    "Final Year Project: An interactive static web platform for Biology, Physics, and Computer Science featuring a 3D Cell Explorer, Mechanics Simulator, Data Structures Visualizer, Flashcards, and Quizzes.",
  keywords:
    "AI ScienceVerse, Final Year Project, STEM learning, 3D cell explorer, physics simulator, data structures visualizer",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#f8fafc] text-slate-900">
        {children}
      </body>
    </html>
  );
}
