import type { Metadata } from "next";
import { Geist, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
const sans=Geist({variable:"--font-sans",subsets:["latin"]});
const serif=Cormorant_Garamond({variable:"--font-serif",subsets:["latin"],weight:["500","600","700"]});
export const metadata:Metadata={title:"La Buanderie du Méditerranée | Blanchisserie industrielle à Raoued",description:"Blanchisserie industrielle et pressing pour hôtels, restaurants, cliniques et entreprises à Raoued, Ariana."};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="fr"><body className={`${sans.variable} ${serif.variable}`}>{children}</body></html>}