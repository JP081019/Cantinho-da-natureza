import { createPortal } from "react-dom";
import { useEffect, useState } from "react";
import { Analytics } from "@vercel/analytics/react";
import { Modal } from "./Modal";
import { venue } from "../data/venue";
import "./analytics.css";

const storageKey = "cantinho-analytics";
const measurementId = "G-LDO76X0N8G";
type Choice = "accepted" | "rejected";
function readChoice(): Choice | null {
  try {
    const value = localStorage.getItem(storageKey);
    return value === "accepted" || value === "rejected" ? value : null;
  } catch {
    return null;
  }
}

function contactEvent(link: HTMLAnchorElement) {
  if (link.protocol === "tel:") return "click_phone";
  if (link.hostname === "wa.me") return "click_whatsapp";
  if (link.href === venue.maps) return "click_directions";
  if (link.href === venue.instagram) return "click_instagram";
  if (link.href === venue.facebook) return "click_facebook";
}

function startGoogleAnalytics(allowed: () => boolean) {
  const host = window as Window & { dataLayer?: unknown[] };
  const layer = (host.dataLayer ??= []);
  function gtag(..._command: unknown[]) {
    // Google tag consumes the Arguments object used by its official queue.
    // eslint-disable-next-line prefer-rest-params
    if (_command.length) layer.push(arguments);
  }
  const denied = {
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  };
  gtag("consent", "default", { ...denied, analytics_storage: "denied" });
  gtag("consent", "update", { ...denied, analytics_storage: "granted" });
  gtag("js", new Date());
  gtag("config", measurementId, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    page_location: location.origin + location.pathname,
  });

  const script = document.createElement("script");
  script.async = true;
  script.src = "https://www.googletagmanager.com/gtag/js?id=" + measurementId;
  document.head.append(script);
  function track(event: MouseEvent) {
    if (event.type === "auxclick" && event.button !== 1) return;
    const link = event.target instanceof Element && event.target.closest("a");
    const name = link instanceof HTMLAnchorElement && contactEvent(link);
    if (name && allowed()) gtag("event", name);
  }
  document.addEventListener("click", track);
  document.addEventListener("auxclick", track);
  return () => {
    gtag("consent", "update", { ...denied, analytics_storage: "denied" });
    document.removeEventListener("click", track);
    document.removeEventListener("auxclick", track);
    script.remove();
  };
}

export function SiteAnalytics() {
  const [choice, setChoice] = useState(readChoice);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const production = import.meta.env.PROD && location.origin === venue.url;
  const enabled = production && choice === "accepted";
  useEffect(() => {
    if (enabled) return startGoogleAnalytics(() => readChoice() !== "rejected");
  }, [enabled]);
  useEffect(() => {
    const sync = (event: StorageEvent) => {
      if (event.key === storageKey || event.key === null) location.reload();
    };
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);
  function save(next: Choice) {
    try {
      localStorage.setItem(storageKey, next);
    } catch {
      /* Choice remains active for this page. */
    }
    const revoke = enabled && next === "rejected";
    setChoice(next);
    setSettingsOpen(false);
    if (revoke && readChoice() === "rejected") location.reload();
  }
  return (
    <>
      {enabled && (
        <Analytics
          beforeSend={(event) =>
            readChoice() === "rejected"
              ? null
              : { ...event, url: location.origin + location.pathname }
          }
        />
      )}
      {choice === null &&
        createPortal(
          <aside
            className="analytics-notice"
            aria-label="Preferências de privacidade"
          >
            <p>
              Com sua permissão, usamos ferramentas de análise para entender as
              visitas e os cliques nos canais de contato.
            </p>
            <div className="actions">
              <button className="pill" onClick={() => save("accepted")}>
                Aceitar análise
              </button>
              <button
                className="pill secondary"
                onClick={() => save("rejected")}
              >
                Recusar
              </button>
              <button
                className="privacy-link"
                onClick={() => setSettingsOpen(true)}
              >
                Saiba mais
              </button>
            </div>
          </aside>,
          document.body,
        )}
      <button
        className="privacy-link privacy-settings"
        onClick={() => setSettingsOpen(true)}
      >
        Privacidade e preferências
      </button>
      {settingsOpen && (
        <Modal
          id="analytics-settings"
          label="Preferências de privacidade"
          onDismiss={() => setSettingsOpen(false)}
        >
          <h2>Privacidade e preferências</h2>
          <p>
            Com sua permissão, o Google Analytics 4 e o Vercel Web Analytics
            medem as visitas ao site. O Google Analytics também registra cliques
            nos canais de contato. Os eventos personalizados enviam o tipo de
            interação, sem incluir mensagens ou dados que você forneça ao entrar
            em contato.
          </p>
          <p>
            O Google Analytics pode usar cookies para medir visitas. Sua escolha
            de privacidade é salva neste navegador. Você pode alterá-la a
            qualquer momento.
          </p>
          <div className="actions">
            <button className="pill" onClick={() => save("accepted")}>
              Aceitar análise
            </button>
            <button className="pill secondary" onClick={() => save("rejected")}>
              Recusar
            </button>
          </div>
        </Modal>
      )}
    </>
  );
}
