import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";
import { Toaster } from "sonner";
import "./globals.css";
import { NextSSRPlugin } from "@uploadthing/react/next-ssr-plugin";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { connection } from "next/server"; // [!code ++]
import { NuqsAdapter } from "nuqs/adapters/next/app";
import { Suspense } from "react"; // [!code ++]
import { extractRouterConfig } from "uploadthing/server";
import { TailwindIndicator } from "@/components/tailwind-indicator";
import { ThemeProvider } from "@/components/ui/theme-provider";
import { constructMetadata } from "@/lib/constructMetadata";
import ReactQueryProvider from "@/utils/ReactQueryProvider";
import { ourFileRouter } from "./api/uploadthing/core";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

async function UTSSR() {
  await connection(); // [!code ++]

  return <NextSSRPlugin routerConfig={extractRouterConfig(ourFileRouter)} />;
}
export const metadata: Metadata = constructMetadata();

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning={true}>
      <body
        className={`${inter.variable} ${GeistSans.variable} ${GeistMono.variable} font-sans antialiased`}
      >
        <Suspense>
          <UTSSR />
        </Suspense>
        <ReactQueryProvider>
          <ThemeProvider
            attribute="class"
            defaultTheme="light"
            disableTransitionOnChange
            enableSystem
          >
            <NuqsAdapter>
              <div className="min-h-screen bg-background">
                <main>{children}</main>
              </div>
              <Toaster closeButton richColors />
              <TailwindIndicator />
            </NuqsAdapter>
          </ThemeProvider>
        </ReactQueryProvider>
      </body>
    </html>
  );
}
