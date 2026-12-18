import styles from './AboutPage.module.css';

function AboutPage() {
  return (
    <section className={styles.page}>
      <span className={styles.eyebrow}>About the Developer</span>
      <div className={styles.accentLine} aria-hidden="true" />

      <h1 className={styles.name}>Olga Minaieva</h1>
      <p className={styles.role}>Frontend Developer</p>

      <p className={styles.bio}>
        Hi! I&apos;m Olga, a frontend developer currently improving my React and TypeScript skills
        through the RS School React course. This Character Catalog was created as part of my
        learning journey to explore client-side routing, nested routes, URL-based state management,
        API integration, and automated testing. The application allows users to browse characters,
        search by name, navigate through paginated results, and explore individual character
        details.
      </p>

      <div className={styles.courseCard}>
        <h2 className={styles.cardHeading}>About the Course</h2>
        <a
          className={styles.courseLink}
          href="https://rs.school/courses/reactjs"
          target="_blank"
          rel="noopener noreferrer"
        >
          RS School React Course <span aria-hidden="true">↗</span>
        </a>
      </div>
    </section>
  );
}

export default AboutPage;
