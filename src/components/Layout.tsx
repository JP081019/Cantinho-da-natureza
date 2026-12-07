import { useEffect, useState } from "react";
import { venue, navigation } from "../data/venue";
import { ContactButton } from "./Shared";
import { Modal } from "./Modal";
function Brand() {
  return <img className="brand" src={venue.logo} alt={venue.name} />;
}
function Navigation({
  mobile,
  onNavigate,
}: {
  mobile?: boolean;
  onNavigate?: () => void;
}) {
  return (
    <nav aria-label={mobile ? "Menu móvel" : "Principal"}>
      {navigation.map(([id, label]) => (
        <a key={id} href={"#" + id} onClick={onNavigate}>
          {label}
        </a>
      ))}
    </nav>
  );
}
export function Header() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const marker = document.getElementById("page-start");
    if (!marker) return;
    const observer = new IntersectionObserver(([entry]) =>
      setScrolled(!entry.isIntersecting),
    );
    observer.observe(marker);
    return () => observer.disconnect();
  }, []);
  const [open, setOpen] = useState(false);
  return (
    <>
      <a className="skip" href="#espaco">
        Pular para o conteúdo
      </a>
      <span id="page-start" aria-hidden="true" />
      <header className={scrolled ? "scrolled" : undefined}>
        <a aria-label={venue.name + " — início"} href="#inicio">
          <Brand />
        </a>
        <Navigation />
        <ContactButton section="inicio" />
        <button
          className="menu"
          aria-label="Abrir menu"
          aria-expanded={open}
          aria-haspopup="dialog"
          onClick={() => setOpen(true)}
        >
          ☰
        </button>
      </header>
      {open && (
        <Modal id="drawer" label="menu" onDismiss={() => setOpen(false)}>
          <Brand />
          <Navigation mobile onNavigate={() => setOpen(false)} />
          <ContactButton section="inicio" />
        </Modal>
      )}
    </>
  );
}
export function Footer() {
  return (
    <footer>
      <a href="#inicio">
        <Brand />
      </a>
      <div>
        <a href={venue.instagram}>
          <i className="bi bi-instagram" aria-hidden="true" /> Instagram
        </a>
        <a href={venue.facebook}>
          <i className="bi bi-facebook" aria-hidden="true" /> Facebook
        </a>
      </div>
      <a className="credit" href={venue.agency}>
        <img src={venue.agencyLogo} alt="" loading="lazy" />
        Desenvolvido por JP Creative
      </a>
    </footer>
  );
}
