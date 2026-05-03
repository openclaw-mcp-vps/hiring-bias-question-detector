import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hiring Bias Question Detector – Flag Biased Interview Questions",
  description: "Scan interview questions for unconscious bias and legal issues in real-time. Get severity scores, suggestions, and export clean question sets."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="40d38b1c-e096-42bb-8edf-d25a9dbf50da"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  );
}
