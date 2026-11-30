import { Section } from '@/components/Section'
import { about, sections } from '@/pages/Home/sources'

export const About = () => (
  <Section {...sections.about}>
    {about.map(({ segments, variant }, index) => (
      <p
        className={variant ? `about-paragraph about-${variant}` : 'about-paragraph'}
        key={index}
      >
        {segments.map(({ text, href, external }, segmentIndex) =>
          href ? (
            <a
              className="about-link"
              href={href}
              key={`${index}-${segmentIndex}`}
              {...(external ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
            >
              {text}
            </a>
          ) : (
            <span key={`${index}-${segmentIndex}`}>{text}</span>
          )
        )}
      </p>
    ))}
  </Section>
)
