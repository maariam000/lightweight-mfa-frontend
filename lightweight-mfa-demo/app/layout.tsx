"use client";
import { Toaster } from "react-hot-toast";
import "./globals.css";
import ReduxProvider from "@/StoreProvider";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Toaster />
        <ReduxProvider>
          <div className="">
            <div className="">{children}</div>
          </div>
        </ReduxProvider>
      </body>
    </html>
  );
}
