import React from 'react';
import clsx from 'clsx';
import Layout from '#components/Layout';
import Button from '#components/Button';
import Image from '#components/Image';
import { CursorTag } from '#components/HeroMarks';
import portrait from '#assets/resume/portrait-min.jpg?size';
import { contactInfo } from '#constants/contactInfo';
import { roleLines } from '#constants/roleLines';
import Role from '#pages/Resume/components/Role';
import Strength from '#pages/Resume/components/Strength';
import { roles } from '#pages/Resume/resources/roles';
import { studyLinks } from '#constants/studyLinks';
import { meta } from '#pages/Resume/resources/meta';
import typography from '#styles/type.module.css';
import styles from './Resume.module.css';

// Resume page on tokens and the 960 column (slice 6, D-087). The page carries the resume's content so it
// can be read and searched in the browser, with the PDF as the download. Short copy is inline (D-003);
// the role list lives in resources/ because it is data.

// Case study cards with their proof. Each proof line uses a fact already on the study page it links to (D-124).
const strengths = [
  {
    title: 'Design tokens at enterprise scale',
    proof: 'I built the token framework in TypeScript and a CLI that syncs it with Figma\u00a0variables.',
    to: studyLinks.toyota,
    linkText: 'Toyota case study',
    palette: 'brand',
  },
  {
    title: 'Accessible, localized\u00a0components',
    proof: '20 components for Indeed\u2019s design system, documented with WCAG and right-to-left guidance.',
    to: studyLinks.indeed,
    linkText: 'Indeed case study',
    palette: 'tertiary',
  },
  {
    title: 'Self-serve workflows',
    proof: 'ActBlue admins set up and fix their Salesforce sync themselves, cutting support costs an estimated $1.5M a year.',
    to: studyLinks.actblue,
    linkText: 'ActBlue case study',
    palette: 'quaternary',
  },
] as const;

const Resume: React.FC = () => (
  <Layout
    title={meta.title}
    metaDescription={meta.description}
    className={styles.page}
    backToTop
  >
    <header className={styles.header}>
      <div className={styles.intro}>
      {/* The visible heading is the position. "Resume:" is read by assistive tech only, so the h1 names the
          page. The name is in the nav on every page. */}
      <h1 className={clsx(typography.titleMd, styles.title)}>
        <span className="sr-only">Resume: </span>
        {roleLines.join(' ')}
      </h1>
      <p className={clsx(typography.bodyMd, styles.summary)}>
        11+ years in design systems, enterprise tools and AI-assisted workflows. I work across product
        design and front-end engineering. At ServiceNow, I launched a component library that cut
        repetitive UI design by 60%, and I build accessibility into every component I ship.
      </p>
      <div className={styles.actions}>
        <Button href={contactInfo.resume.src} newTab icon="download" iconPosition="start" className={styles.action}>
          Download resume (PDF)
        </Button>
        <Button variant="outline" href={contactInfo.email.src} icon="envelope-simple" iconPosition="start" className={styles.action}>
          Contact
        </Button>
      </div>
      </div>
      {/* Stacks above the name below 900px, beside the intro from 900px (D-135). */}
      <figure className={styles.portrait}>
        <Image
          src={portrait.src}
          width={portrait.width}
          height={portrait.height}
          iconFallback="user"
          alt="Jax smiling at the camera outdoors, in a maroon hoodie with a white checkerboard print."
          className={styles.portraitFrame}
          imgClassName={styles.portraitImage}
        />
        <CursorTag name="Jax" className={styles.tag} />
      </figure>
    </header>

    <section className={styles.section} aria-labelledby="looking-for">
      <h2 id="looking-for" className={clsx(typography.headingLg, styles.heading)}>What I’m looking for</h2>
      <p className={clsx(typography.bodyMd, styles.text)}>
        I’m open to short or long-term roles focused on product design or design systems. My
        background is mostly B2B, so I’m at home with complex workflows and working closely with
        technical teams.
      </p>
      <p className={clsx(typography.bodyMd, styles.text)}>
        My ideal opportunity is a long-term, design-driven role where my code skills shape strong
        design systems for multiple product teams.
      </p>
    </section>

    <section className={styles.section} aria-labelledby="experience">
      <h2 id="experience" className={clsx(typography.headingLg, styles.heading)}>Experience</h2>
      <ul className={styles.roles}>
        {roles.map((role, index) => (
          <Role key={`${role.company}-${role.startDate}`} role={role} index={index} total={roles.length} />
        ))}
      </ul>
    </section>

    <section className={styles.section} aria-labelledby="education">
      <h2 id="education" className={clsx(typography.headingLg, styles.heading)}>Education</h2>
      <p className={clsx(typography.bodyMd, styles.text)}>
        The Art Institute of Austin, Bachelor of Fine Arts, Web Design and Interactive Media
      </p>
    </section>

    <section className={styles.section} aria-labelledby="case-studies">
      <h2 id="case-studies" className={clsx(typography.headingLg, styles.heading)}>Case studies</h2>
      <ul className={styles.strengths}>
        {strengths.map((strength) => (
          <Strength key={strength.title} {...strength} />
        ))}
      </ul>
    </section>
  </Layout>
);

export default Resume;
