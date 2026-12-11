import {
  NJFullSection,
  NJTextSection1,
  NJContactDetails,
  type INJContactInfo,
  type INJContactHours,
} from '@neja-digital/react-ui';
import { siteConfig } from '../../config/site.config';
import { contact } from '../../content/home';
import ContactForm from '../contact/ContactForm';

export default function ContactSection() {
  const { contact: { address, email, phone }, openingHours, map } = siteConfig;
  const { labels } = contact;

  const contactHours: INJContactHours = {
    title: contact.hoursTitle,
    hours: openingHours,
  };

  const contactInfo: INJContactInfo = {
    title: contact.detailsTitle,
    address: address,
    email: email,
    phone: phone,
  };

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
            njOpeningHours={contactHours}
            njLabels={labels}
          />
          <ContactForm />
        </section>
      </NJTextSection1>
    </NJFullSection>
  );
}
