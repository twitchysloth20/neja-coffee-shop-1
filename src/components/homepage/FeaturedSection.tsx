import { NJButton, NJFeaturedSection1, NJFullSection, type INJCardProps } from '@neja-digital/react-ui';
import '/src/assets/css/card.css';
import { featured } from '../../content/home';

export default function FeaturedSection() {
  // The middle card is raised more than the others
  const featuredItems: INJCardProps[] = featured.items.map((item, i) => ({
    njTitle: item.title,
    njText: item.text,
    njImgData: item.image,
    njRounded: 'medium',
    njRaised: i === 1 ? 'emphasized' : 'medium',
    njColor: 'surface',
    njSize: 'large',
  }));

  const featuredCtaButton = (
    <NJButton njVariant="solid" njColor="primary" njRounded="tight">
      {featured.cta.label}
    </NJButton>
  );

  return (
    <NJFullSection>
      <NJFeaturedSection1
        className="content-wrapper"
        njTitle={featured.title}
        njFeaturedItems={featuredItems}
        njCtaButtons={featuredCtaButton}
      />
    </NJFullSection>
  );
}
