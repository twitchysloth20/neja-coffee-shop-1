import { type INJHeroBackground, NJButton, NJHeroSection1 } from '@neja-digital/react-ui';
import { hero } from '../../content/home';

export default function HeroSection() {
  const { backgroundImages, ctas } = hero;

  const heroBackground: INJHeroBackground = {
    mobileBg: backgroundImages.mobile,
    tabletBg: backgroundImages.tablet,
    tabletHBg: backgroundImages.tabletLandscape,
    desktopBg: backgroundImages.desktop,
  };

  const ctaButtons = (
    <>
      <NJButton njVariant="solid" njColor="secondary" njRounded="tight">
        {ctas[0].label}
      </NJButton>
      <NJButton njVariant="solid" njColor="primary" njRounded="tight">
        {ctas[1].label}
      </NJButton>
    </>
  );

  return (
    <NJHeroSection1
      njBackgroundImages={heroBackground}
      njOverlay={-0.1}
      njBlur={8}
      njHeadline={hero.headline}
      njSubheadline={hero.subheadline}
      njSupporting={hero.supporting}
      njCtaButtons={ctaButtons}
    />
  );
}
