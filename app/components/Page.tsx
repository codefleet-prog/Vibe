import type { ReactNode } from "react";
import Footer from "./Footer";
import Nav from "./Nav";

/** The frame every page except the homepage shares: nav, a titled column, footer. */
export default function Page({ label, title, children }: { label: string; title: string; children: ReactNode }) {
  return (
    <>
      <Nav />
      <main className="shell pb-24 pt-[4.5rem] lg:pb-32">
        <div className="mx-auto max-w-3xl">
          <header className="border-b border-line pb-10 pt-14 lg:pt-20">
            <p className="label">{label}</p>
            <h1 className="display section-title mt-6">{title}</h1>
          </header>
          {children}
        </div>
      </main>
      <Footer />
    </>
  );
}
