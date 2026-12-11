import { NJFullSection, NJImageSection1 } from '@neja-digital/react-ui';
import { about } from '../../content/home';

export default function AboutSection() {
  const paragraphsJsx = (
    <>
      {about.paragraphs.map(text => <p key={text}>{text}</p>)}
    </>
  );

  return (
    <NJFullSection njBackground="surface">
      <NJImageSection1
        className="content-wrapper"
        njImgPos="right"
        njImgData={about.image}
        njTitle={about.title}
        njContent={paragraphsJsx} />
    </NJFullSection>
  );
}
