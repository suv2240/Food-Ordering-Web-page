import Image from "next/image";
import styles from "./page.module.css"; 
import Header from "./_components/Header";
import Hero from "./_components/Hero";
import Offer from "./_components/Offer";
import Footer from "./_components/Footer";
export default function Home() {
  return (
  <main>
<Header />
<Hero />
<Offer/>
<Footer />
  </main>
  );
}
