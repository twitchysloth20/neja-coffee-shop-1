import { NJFullSection, NJTestimonial, NJTextSection1 } from '@neja-digital/react-ui';
import { testimonials } from '../../content/home';

export default function TestimonialsSection() {
  const testimonialsJsx = testimonials.items.map(item => (
    <NJTestimonial
      key={item.author}
      njAuthor={item.author}
      njReview={item.text}
      njRating={item.rating}
    />
  ));

  return (
    <NJFullSection id="testimonials" njBackground="surface">
      <NJTextSection1 className="content-wrapper testimonials-section">
        <h2 className="testimonials__title section__title">{testimonials.title}</h2>
        <div className="testimonials__wrapper">
          {testimonialsJsx}
        </div>
      </NJTextSection1>
    </NJFullSection>
  );
}
