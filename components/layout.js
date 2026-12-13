import localFont from "next/font/local";
import { Source_Serif_4 } from "next/font/google";
import { useRouter } from "next/router";
import Navbar from "./navbar";
import Footer from "./footer";

// Body face. Weights are mapped to the CSS scale so `font-normal` is Light,
// `font-medium` Medium and so on; Thin is kept only for oversized display text.
const sukhumvitSet = localFont({
  src: [
    { path: "../public/sukhumvit-set/SukhumvitSet-Thin.ttf", weight: "200" },
    { path: "../public/sukhumvit-set/SukhumvitSet-Light.ttf", weight: "400" },
    { path: "../public/sukhumvit-set/SukhumvitSet-Medium.ttf", weight: "500" },
    { path: "../public/sukhumvit-set/SukhumvitSet-SemiBold.ttf", weight: "600" },
    { path: "../public/sukhumvit-set/SukhumvitSet-Bold.ttf", weight: "700" },
  ],
  display: "swap",
});

// Small uppercase labels, matching the wordmark.
const stereogothic = localFont({
  src: "../public/stereogothic/StereoGothic-400.ttf",
  display: "swap",
});

// Editorial serif for headings.
const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  axes: ["opsz"],
  display: "swap",
});

export default function Layout({ children }) {
  const { pathname } = useRouter();

  return (
    <>
      {/* On :root rather than a wrapper so portalled UI (the mobile menu) gets them too. */}
      <style jsx global>{`
        :root {
          --font-sukhumvit: ${sukhumvitSet.style.fontFamily};
          --font-stereogothic: ${stereogothic.style.fontFamily};
          --font-serif-face: ${sourceSerif.style.fontFamily};
        }
      `}</style>
      <div className="flex min-h-screen flex-col">
        <Navbar />
        <main key={pathname} className="flex-1 animate-in fade-in duration-700">
          {children}
        </main>
        <Footer />
      </div>
    </>
  );
}
