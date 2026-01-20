import Image from "next/image";
import Hero from "./components/Hero";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Services from "./components/Services";
import Process from "./components/Process";
import CTA from "./components/CTA";

export default function Home() {
  return (
   <div className="bg-slate-50 text-slate-800 selection:bg-slate-900 selection:text-white">
    <Header />
     <Hero />
      <Services />
      <Process />
      <CTA />
     <Footer />
   </div>
  );
}
