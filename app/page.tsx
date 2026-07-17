import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import QuemSomos from "@/components/QuemSomos";
import Servicos from "@/components/Servicos";
import Planos from "@/components/Planos";
import Depoimentos from "@/components/Depoimentos";
import Contato from "@/components/Contato";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <Hero />
      <QuemSomos />
      <Servicos />
      <Planos />
      <Depoimentos />
      <Contato />
      <Footer />
    </>
  );
}
