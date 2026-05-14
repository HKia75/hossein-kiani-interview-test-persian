import type { Metadata } from "next";
import "./globals.css";
import HeaderOrganism from "@/components/organisms/HeaderOrganism";

export const metadata: Metadata = {
    title: "Hossein Kiani interview task",
};
export const viewport = {
    width: "device-width",
    initialScale: "1.0",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html
            lang="fa-IR"
            dir="rtl"
            className={`h-full scroll-smooth antialiased`}
        >
            <body className="bg-grey-50 relative flex min-h-full flex-col pt-18">
                <HeaderOrganism />
                {children}
            </body>
        </html>
    );
}
