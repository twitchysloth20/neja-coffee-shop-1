import { Link } from 'react-router';
import { NJButtonLink, NJCard, NJFullSection, NJTextSection1, type TNJCardProps } from '@neja-digital/react-ui';
import { experience } from '../../content/home';

export default function ExperienceSection() {
  const { highlights, cta } = experience;

  const paragraphsJsx = (
    <>
      {experience.paragraphs.map(text => <p key={text}>{text}</p>)}
    </>
  );

  const highlightsContentJsx = (
    <ul className="highlights-list">
      {highlights.items.map(item => <li key={item}>{item}</li>)}
    </ul>
  );

  const highlightsProps: TNJCardProps = {
    njTitle: highlights.title,
    njContent: highlightsContentJsx,
    njImgData: highlights.image,
    njRounded: 'medium',
    njRaised: 'medium',
    njColor: 'surface',
  };

  const highlightsJsx = (
    <NJCard {...highlightsProps} />
  );

  const ctaButtonsJsx = (
    <NJButtonLink
      as={Link}
      to={cta.href}
      njVariant="solid"
      njColor="primary"
      njRounded="tight"
    >
      {cta.label}
    </NJButtonLink>
  );

  return (
    <NJFullSection>
      <NJTextSection1
        className="content-wrapper experience-section"
        njTitle={experience.title}
        njContent={paragraphsJsx}
        njHighlights={highlightsJsx}
        njCtaButtons={ctaButtonsJsx}
        njDirection="reverse"
        njCtaButtonsPos="first"
      />
    </NJFullSection>
  );
}
