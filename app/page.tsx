import { business } from "../config/business";
import { seo } from "../lib/seo";
import {
  HeroCopy,
  Photo,
  Heading,
  Features,
  OfferGrid,
  Steps,
  FAQ,
  ContactPanel,
} from "../components/Common";
import Link from "next/link";

export const metadata = seo(
  "/",
  business.label + " em Cachoeirinha",
  business.subtitle,
);

export default function Home() {
  return (
    <>
      <section className="hero spa-hero">
        <div className="wrap hero-inner">
          <Photo />
          <HeroCopy eyebrow="Estética animal em Cachoeirinha" />
        </div>
      </section>
      <section className="section wrap spa-intro">
        <Heading title="Cuidado e tranquilidade" description={business.intro} />
        <Link className="text-link" href="/sobre">
          Conheça a proposta
        </Link>
      </section>
      <OfferGrid title="Escolha o cuidado para o seu pet" />
      <Features title="Uma experiência para tutor e pet" />
      <Steps title="Prepare um momento de cuidado" />
      <FAQ />
      <ContactPanel />
    </>
  );
}
