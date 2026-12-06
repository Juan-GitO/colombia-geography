import styles from '../styles/Layout.module.css';

export default function References() {
  return (
    <div>
      <header className={styles.pageHeader}>
        <span className={styles.badge}>Sources & Citations</span>
        <h1 className={styles.title}>References</h1>
        <p className={styles.subtitle}>
          Trusted, peer-reviewed, and institutional sources organized in alphabetized APA format.
        </p>
      </header>
      <section className={styles.section}>
        <article className={styles.card}>
          <h3>APA Citations</h3>
          <ul className={styles.apaList}>
            <li className={styles.apaItem}>
              ProQuest. (2026). Colombia: Land and Climate. CultureGrams Online Edition. Retrieved from http://online.culturegrams.com/world/world_country_sections.php?cid=35&cn=Colombia&sname=Land_and_Climate&snid=1.
            </li>
            <li className={styles.apaItem}>
              Convention on Biological Diversity. (2026). <em>Colombia: Biodiversity and Conservation</em>. Retrieved from https://www.cbd.int/countries/profile/?country=co
            </li>
            <li className={styles.apaItem}>
              ProQuest. (2026). Colombia: History. CultureGrams Online Edition. Retrieved from http://online.culturegrams.com/world/world_country_sections.php?cid=35&cn=Colombia&sname=History&snid=2.
            </li>
            <li className={styles.apaItem}>
              ProQuest. (2026). Colombia: General Attitudes. CultureGrams Online Edition. Retrieved from http://online.culturegrams.com/world/world_country_sections.php?cid=35&cn=Colombia&sname=General_Attitudes&snid=6.
            </li>
            <li className={styles.apaItem}>
              ProQuest. (2026). Colombia: Economy. CultureGrams Online Edition. Retrieved from http://online.culturegrams.com/world/world_country_sections.php?cid=35&cn=Colombia&sname=Economy&snid=19.
            </li>
            <li className={styles.apaItem}>
              Skyjems. (2026). Quimbaya Goldwork - Pre-Columbian Lost-Wax Casting From The Cauca Valley. Retrieved from https://skyjems.ca/pages/encyclopedia-quimbaya-goldwork
            </li>
            <li className={styles.apaItem}>
              Banco de la Republica. (2026). Atlas físico y político de la república de Venezuela / dedicado por su autor, el coronel de ingenieros Agustín Codazzi al Congreso Constituyente de 1830. Retrieved from https://babel.banrepcultural.org/digital/collection/p17054coll13/id/233/.
            </li>
            <li className={styles.apaItem}>
              Central Intelligence Agency. (2008). <em>Colombia: Physiographic Map</em>. Retrieved from https://www.cia.gov/resources/map/colombia/.
            </li>
            <li className={styles.apaItem}>
              Spear700. (2026, December 1). <em>How Colombia's borders changed over time</em> [Video]. YouTube. http://www.youtube.com/watch?v=h3qHi8CnNUE
            </li>
            <li className={styles.apaItem}>
              earthquakeradar.io. (2026). <em>Colombia's Earthquake History: The Andes Threat</em>. Retrieved from https://earthquakeradar.io/blog/colombia-earthquake-history-andes-threat.html.
            </li>
            <li className={styles.apaItem}>
              ProQuest. (2026). Colombia: Economy. CultureGrams Online Edition. Retrieved from http://online.culturegrams.com/world/world_country_sections.php?cid=35&cn=Colombia&sname=Economy&snid=19.
            </li>
            <li className={styles.apaItem}>
              Center For Strategic & International Studies. (2026). <em>A Closer Look at Colombia's Illegal, Artisanal, and Small-Scale Mining</em>. Retrieved from https://www.csis.org/analysis/closer-look-colombias-illegal-artisanal-and-small-scale-mining.
            </li>
            <li className={styles.apaItem}>
              USGS. (2026). <em>National Minerals & Information Center - Colombia</em>. Retrieved from https://www.usgs.gov/centers/national-minerals-information-center/colombia.
            </li>
            <li className={styles.apaItem}>
              Latin America & Carribean Geographic. (2026). <em>Colombia's Majestic Mountain Ranges: Guardians of Biodiversity and Culture</em>. Retrieved from https://lacgeo.com/mountain-ranges-colombia.
            </li>
          </ul>
        </article>
      </section>
    </div>
  );
}