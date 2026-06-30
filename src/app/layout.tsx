import type { Metadata } from "next";
import { Playfair_Display, Great_Vibes, Dancing_Script, Poppins } from "next/font/google";
import "./globals.css";
import { AudioProvider } from "@/context/AudioContext";
import { GameProvider } from "@/context/GameContext";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const greatVibes = Great_Vibes({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-great-vibes",
  display: "swap",
});

const dancingScript = Dancing_Script({
  subsets: ["latin"],
  variable: "--font-dancing-script",
  display: "swap",
});

const poppins = Poppins({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: "For Diti Paul | The Universe That Led Me To You",
  description: "A deeply emotional, interactive birthday journey created by Aalok Shaw for Diti Paul.",
  openGraph: {
    title: "For Diti Paul | The Universe That Led Me To You",
    description: "A deeply emotional, interactive birthday journey created by Aalok Shaw for Diti Paul.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${greatVibes.variable} ${dancingScript.variable} ${poppins.variable} h-full scroll-smooth`}
    >
      <body className="min-h-full bg-[#030008] text-gray-100 font-sans antialiased overflow-x-hidden">
        <AudioProvider>
          <GameProvider>
            {children}
          </GameProvider>
        </AudioProvider>
      </body>
    </html>
  );
}
