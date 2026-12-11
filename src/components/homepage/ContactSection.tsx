import { NJFullSection, NJTextSection1, NJContactDetails } from '@neja-digital/react-ui';
import { siteConfig } from '../../config/site.config';
import { contact } from '../../content/home';
import ContactForm from '../contact/ContactForm';

export default function ContactSection() {
  const { contact: { address, email, phone }, openingHours, map } = siteConfig;
  const { labels } = contact;

  const openingHoursJsx = (
    <>
      <h3>{contact.hoursTitle}</h3>
      <ul>
        {openingHours.map(({ days, opens, closes }) => (
          <li key={days}>
            <strong>{days}</strong>: {opens && closes ? `${opens} - ${closes}` : labels.closed}
          </li>
        ))}
      </ul>
    </>
  );

  const contactInfo = (
    <>
      <h3>{contact.detailsTitle}</h3>
      <p><strong>{labels.address}:</strong> <span>{address}</span></p>
      <p><strong>{labels.email}:</strong> <a href={`mailto:${email}`}>{email}</a></p>
      <p><strong>{labels.phone}:</strong> <a href={`tel:${phone.replace(/[^\d+]/g, '')}`}>{phone}</a></p>
    </>
  );

  return (
    <NJFullSection njBackground="background">
      <NJTextSection1 className="content-wrapper contact-section">
        <h2 className="contact__title section__title">{contact.title}</h2>
        <section className="contact__map">
          <iframe src={map.embedUrl} title={map.title} loading="lazy" />
        </section>
        <section className="contact__info">
          <NJContactDetails
            className="contact__details"
            njInfo={contactInfo}
            njOpeningHours={openingHoursJsx}
          />
          <ContactForm />
        </section>
      </NJTextSection1>
    </NJFullSection>
  );
}
