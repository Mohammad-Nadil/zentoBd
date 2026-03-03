import "./globals.css";
import Navbar from "@/components/Navbar";
import { ThemeProvider } from "next-themes";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Physics2DPlugin from "gsap/Physics2DPlugin";

export const metadata = {
  title: "ZentoBD",
  description: "Official ZentoBD Store",
};
gsap.registerPlugin(ScrollTrigger, Physics2DPlugin, SplitText, useGSAP);

export default function RootLayout({ children }) {
  return (
    <html className="dark" lang="en" suppressHydrationWarning>
      <body
        cz-shortcut-listen="true"
        className={`antialiased bg-background dark:bg-background-dark min-h-screen `}
      >
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <Navbar />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
