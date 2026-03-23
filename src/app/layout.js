import "./globals.css";
import Navbar from "@/components/Navbar";
import { Poppins, Audiowide } from "next/font/google";
import SmoothScroll from "./components/SmoothScroll";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

const audiowide = Audiowide({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-audiowide",
  display: "swap",
});


export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body >
        <SmoothScroll>
        <Navbar />
        {children}
        </SmoothScroll>
      </body>
    </html>
  );
}