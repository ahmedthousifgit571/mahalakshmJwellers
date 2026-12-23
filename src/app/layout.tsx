import type { Metadata, Viewport } from "next";
import "@fontsource-variable/noto-serif-display/standard.css";
import "@fontsource/pinyon-script/400.css";
import "@fontsource-variable/jost";
import "@fontsource/manjari/400.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mahalakshmi Gold Covering — One gram gold jewellery, Kochi",
  description:
    "Gold covering and one gram gold jewellery in Kochi: Kerala bridal sets, temple jewellery, AD stone pieces and daily wear, priced by the piece.",
};

export const viewport: Viewport = {
  themeColor: "#45101a",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
