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
      <section className="section spa-ritual">
        <div className="wrap split-story">
          <div>
            <p className="eyebrow">Um ritual de cuidado</p>
            <h2>Um momento tranquilo para o seu Totó.</h2>
            <p>
              Escolha o cuidado que deseja consultar e combine com a equipe os
              detalhes da experiência do seu pet.
            </p>
          </div>
          <div className="info-stack">
            <div><h3>Escolher</h3><p>Veja as opções de banho, tosa e estética.</p></div>
            <div><h3>Preparar</h3><p>Confirme o que seu pet precisa para o atendimento.</p></div>
            <div><h3>Relaxar</h3><p>Combine o horário diretamente com o SPA.</p></div>
          </div>
        </div>
      </section>
      <Features title="Uma experiência para tutor e pet" />
      <Steps title="Prepare um momento de cuidado" />
      <FAQ />
      <ContactPanel />
    </>
  );
}
