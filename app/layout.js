import "@fontsource-variable/manrope";
import "@fontsource/ibm-plex-mono/400.css";
import "./style.css";

export const metadata = {
  title: "Bhuvan B — Software Developer",
  description: "Bhuvan B, a software developer and MCA student in Bengaluru, builds Java tools and web apps and studies cloud computing at PES University."
};

const initTheme = `try {
  document.documentElement.dataset.theme = localStorage.getItem("theme") ||
    (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
} catch {}`;

export default function Layout({ children }) {
  return <html lang="en" suppressHydrationWarning>
    <head><script dangerouslySetInnerHTML={{__html: initTheme}} /></head>
    <body>{children}</body>
  </html>;
}
