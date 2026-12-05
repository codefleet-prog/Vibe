import type { Metadata } from "next";
import Footer from "./components/Footer";
import Nav from "./components/Nav";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <>
      <Nav />
      <main className="shell flex flex-1 flex-col justify-center pb-24 pt-40">
        <p className="label">Error 404</p>
        <h1 className="display mt-6 text-[clamp(3.5rem,16vw,10rem)]">
          Wrong room.
        </h1>
        <p className="mt-7 max-w-md text-lg">This page doesn&apos;t exist, or it moved. The map is still where you left it.</p>
        {/* A plain link: the homepage sets up its motion on a full page load. */}
        <a
          href="/"
          className="mt-9 self-start rounded-full bg-lime px-6 py-4 font-bold leading-none text-bg transition-transform hover:scale-[1.03] active:scale-[0.98]"
        >
          Back to the start
        </a>
      </main>
      <Footer />
    </>
  );
}
