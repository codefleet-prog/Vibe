import type { Metadata } from "next";
import Footer from "./components/Footer";
import Nav from "./components/Nav";
import GetTheApp from "./components/home/GetTheApp";
import Hero from "./components/home/Hero";
import HomeMotion from "./components/home/HomeMotion";
import Intro from "./components/home/Intro";
import LogoDefs from "./components/home/LogoDefs";
import { MODE_SCRIPT } from "./components/home/modeScript";
import OnTheMap from "./components/home/OnTheMap";
import PhoneRig from "./components/home/PhoneRig";
import Scene from "./components/home/Scene";
import Tour from "./components/home/Tour";
import "./components/home/home.css";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      {/* First thing in the body: decides the page's mode before anything below is painted. */}
      <script dangerouslySetInnerHTML={{ __html: MODE_SCRIPT }} />
      <LogoDefs />
      <div className="mode-switch-cover" aria-hidden />
      <Nav />
      <Intro />
      <PhoneRig />
      <main className="home">
        <Hero />
        <OnTheMap />
        <Tour />
        <Scene />
        <GetTheApp />
      </main>
      <Footer />
      <HomeMotion />
    </>
  );
}
