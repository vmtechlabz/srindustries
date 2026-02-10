import Hero from "@/components/Hero";
import About from "@/components/About";
import Products from "@/components/Products";
import Services from "@/components/Services";
import Industries from "@/components/Industries";
import Process from "@/components/Process";
import Quality from "@/components/Quality";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <div className="space-y-0">
        <About />
        <Products />
        <Services />
        <Industries />
        <Process />
        <Quality />
        <Contact />
      </div>
    </main>
  );
}
