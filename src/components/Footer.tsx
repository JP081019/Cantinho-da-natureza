import { useState } from "react";
import { sections } from "../data/content";
import { venue, whatsapp } from "../data/venue";
import { SiteAnalytics } from "./SiteAnalytics";
import "./footer.css";

export function Footer() {
  const [paused, setPaused] = useState(false);
  return (
    <footer className="venue-footer" aria-labelledby="footer-title">
      <div className="footer-wordmark" aria-hidden="true">
        {venue.name}
      </div>
      <div className="footer-ribbon">
        <div className="footer-marquee" data-paused={paused} aria-hidden="true">
          {[0, 1].map((group) => (
            <div className="footer-marquee-group" key={group}>
              {[0, 1, 2].map((item) => (
                <span key={item}>
                  {venue.name}
                  <b>✦</b>
                  {venue.city} — {venue.state}
                  <b>✦</b>
                </span>
              ))}
            </div>
          ))}
        </div>
        <button
          className="footer-round footer-pause"
          type="button"
          aria-label={paused ? "Retomar faixa animada" : "Pausar faixa animada"}
          onClick={() => setPaused((value) => !value)}
        >
          <i
            className={paused ? "bi bi-play" : "bi bi-pause"}
            aria-hidden="true"
          />
        </button>
      </div>
      <div className="footer-invite">
        <img
          className="footer-logo"
          src={venue.logo}
          alt={venue.name}
          loading="lazy"
          width="104"
          height="62"
        />
        <h2 id="footer-title">
          Esperamos <em>por você.</em>
        </h2>
        <p>Venha conhecer o Cantinho da Natureza.</p>
        <div className="footer-actions">
          <a
            className="footer-pill footer-primary"
            href={whatsapp(sections.inicio.message)}
            onPointerMove={({
              currentTarget,
              pointerType,
              clientX,
              clientY,
            }) => {
              if (
                pointerType !== "mouse" ||
                !matchMedia(
                  "(hover: hover) and (prefers-reduced-motion: no-preference)",
                ).matches
              )
                return;
              const rect = currentTarget.getBoundingClientRect();
              currentTarget.style.setProperty(
                "--magnet-x",
                ((clientX - rect.left) / rect.width - 0.5) * 8 + "px",
              );
              currentTarget.style.setProperty(
                "--magnet-y",
                ((clientY - rect.top) / rect.height - 0.5) * 6 + "px",
              );
            }}
            onPointerLeave={({ currentTarget }) => {
              currentTarget.style.removeProperty("--magnet-x");
              currentTarget.style.removeProperty("--magnet-y");
            }}
          >
            <span>
              <i className="bi bi-whatsapp" aria-hidden="true" /> Fale conosco
            </span>
          </a>
          <a className="footer-pill" href={venue.maps}>
            <i className="bi bi-geo-alt" aria-hidden="true" /> Como chegar
          </a>
        </div>
      </div>
      <div className="footer-details">
        <address>
          <span>{venue.street}</span>
          <span>
            {venue.city} — {venue.state}
          </span>
          <a href={"tel:" + venue.phone}>{venue.phoneLabel}</a>
        </address>
        <nav className="footer-nav" aria-label="Links do rodapé">
          <a href="#espaco">O Espaço</a>
          <a href="#galeria">Galeria</a>
          <a href="#duvidas">Dúvidas</a>
        </nav>
        <div className="footer-social">
          <a
            className="footer-round"
            href={venue.instagram}
            aria-label="Instagram"
          >
            <i className="bi bi-instagram" aria-hidden="true" />
          </a>
          <a
            className="footer-round"
            href={venue.facebook}
            aria-label="Facebook"
          >
            <i className="bi bi-facebook" aria-hidden="true" />
          </a>
          <a
            className="footer-round footer-top"
            href="#inicio"
            aria-label="Voltar ao topo"
          >
            <i className="bi bi-arrow-up" aria-hidden="true" />
          </a>
        </div>
      </div>
      <div className="footer-legal">
        <small>
          © {new Date().getFullYear()} {venue.name}. Todos os direitos
          reservados.
        </small>
        <SiteAnalytics />
        <a className="footer-credit" href={venue.agency}>
          <img
            src={venue.agencyLogo}
            alt=""
            width="36"
            height="36"
            loading="lazy"
          />
          Desenvolvido por JP Creative
        </a>
      </div>
    </footer>
  );
}
