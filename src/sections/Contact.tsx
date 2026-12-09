import { venue } from "../data/venue";
import { PhotoImage, Heading, ContactButton } from "../components/Shared";
export function Contact() {
  return (
    <section className="wrap spread" id="contato">
      <div>
        <Heading section="contato" />
        <address>
          {venue.street}
          <br />
          {venue.city} – {venue.state}
          <br />
          CEP {venue.postalCode}
        </address>
        <a href={"tel:" + venue.phone}>{venue.phoneLabel}</a>
        <div className="actions">
          <ContactButton section="contato" />
          <a className="pill secondary" href={venue.maps}>
            Como chegar ↗
          </a>
        </div>
      </div>
      <PhotoImage sizes="(max-width: 680px) 88vw, 45vw" id="caminho-jardim" />
    </section>
  );
}
