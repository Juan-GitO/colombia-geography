import { useState } from 'react';
import styles from '../../styles/Layout.module.css';

interface ActiveMap {
  src: string;
  alt: string;
  caption: string;
}

export default function MapsLocation() {
  const [expandedMap, setExpandedMap] = useState<ActiveMap | null>(null);

  return (
    <div>
      <header className={styles.pageHeader}>
        <span className={styles.badge}>Earth Processes • Topic 1</span>
        <h1 className={styles.title}>Maps, Location, and Cartographers</h1>
        <p className={styles.subtitle}>
          Geographic position, latitudinal span, territorial evolution, and the cartographers who mapped Colombia.
        </p>
      </header>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Global Position & Latitudinal Range</h2>
        <div className={styles.grid2}>
          <article className={`${styles.card} ${styles.cardAccentTop}`}>
            <div>
              <h3>Continental Location</h3>
              <p>
                Colombia is located in the northwestern corner of South America, serving as the geographic bridge connecting South America to Central America via Panama.
              </p>
              <p>
                It is the only South American nation with coastlines along both the Pacific Ocean to the west and the Caribbean Sea to the north. Colombia shares land borders with Panama, Venezuela, Brazil, Peru, and Ecuador.
              </p>
            </div>
          </article>

          <article className={`${styles.card} ${styles.cardAccentTop}`}>
            <div>
              <h3>Latitudinal Range</h3>
              <p>
                Colombia straddles the Equator, placing the entire country within the tropical zone. Because of this low-latitude position, Colombia experiences minimal seasonal variation in day length and temperature, with climate governed primarily by elevation rather than seasons.
              </p>
              <p>
                The mainland of Colombia spans roughly <strong>16.7° of latitude</strong>—from <strong>12°27′ N</strong> at Punta Gallinas on the Guajira Peninsula (the northernmost point of mainland South America) down to <strong>4°13′ S</strong> along the Amazon River near Leticia.
              </p>
            </div>
          </article>
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Physiographic & Historical Maps</h2>
        <div className={styles.grid2}>
          <figure className={styles.mediaFigure}>
            <button
              type="button"
              className={styles.clickableMapBtn}
              onClick={() =>
                setExpandedMap({
                  src: 'colombia_physio-2008.jpg',
                  alt: 'Physiographic and political map of Colombia (2008)',
                  caption:
                    'Physiographic Map of Colombia (CIA, 2008): Drawn on a Transverse Mercator projection (central meridian 71°W), includes Caribbean/Pacific island territories.'
                })
              }
            >
              <img
                src="colombia_physio-2008.jpg"
                alt="Physiographic and political map of Colombia"
                className={styles.mediaImage}
              />
              <span className={styles.mapExpandBadge}>Click to Expand</span>
            </button>
            <figcaption className={styles.figcaption}>
              <strong>Figure 1 — Modern Physiographic Map (2008):</strong> Uses a <em>Transverse Mercator projection (CM 71°W)</em> to show Colombia’s Andean topography, river networks, and latitudinal span from 12°N to 4°S.
            </figcaption>
          </figure>

          <figure className={styles.mediaFigure}>
            <button
              type="button"
              className={styles.clickableMapBtn}
              onClick={() =>
                setExpandedMap({
                  src: 'lagrancolombia_map.jpg',
                  alt: '19th-century historical map of Gran Colombia (1840)',
                  caption:
                    'Historical Map of the Republic of Colombia / Gran Colombia (made in 1840 by Agustín Codazzi): Depicts the three founding departments—Cundinamarca (modern Colombia and Panama), Venezuela, and Ecuador.'
                })
              }
            >
              <img
                src="lagrancolombia_map.jpg"
                alt="Historical map of Gran Colombia showing Venezuela, Cundinamarca, and Ecuador"
                className={styles.mediaImage}
              />
              <span className={styles.mapExpandBadge}>Click to Expand</span>
            </button>
            <figcaption className={styles.figcaption}>
              <strong>Figure 2 — Historical Map of Gran Colombia:</strong> Illustrates the early post-independence union composed of the departments of Cundinamarca, Venezuela, and Ecuador.
            </figcaption>
          </figure>
        </div>
      </section>

            {/* Question 3: Time Periods & Territorial History */}
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Historical Existence & Territorial Evolution</h2>
        <article className={styles.card}>
          <div className={styles.timelineVideoSplit}>
            <div>
              <h3>When Has Colombia Existed?</h3>
              <p>
                Following nearly three centuries of Spanish colonial rule as part of the Viceroyalty of New Granada, Colombia declared independence on <strong>July 20, 1810</strong> and secured definitive independence in <strong>1819</strong>. Since independence, the nation has existed under five constitutional eras:
              </p>

              <ul className={styles.timelineList}>
                <li className={styles.timelineItem}>
                  <div className={styles.timelineEra}>
                    <span className={styles.timelineTitle}>Gran Colombia (First Republic of Colombia)</span>
                    <span className={styles.timelineYears}>1819 – 1831</span>
                  </div>
                  <p className={styles.timelineDesc}>
                    A large federal republic envisioned by Simón Bolívar that united present-day Colombia, Venezuela, Ecuador, and Panama before dissolving into separate nations.
                  </p>
                </li>

                <li className={styles.timelineItem}>
                  <div className={styles.timelineEra}>
                    <span className={styles.timelineTitle}>Republic of New Granada</span>
                    <span className={styles.timelineYears}>1831 – 1858</span>
                  </div>
                  <p className={styles.timelineDesc}>
                    Established after the secession of Venezuela and Ecuador, covering modern Colombia and Panama.
                  </p>
                </li>

                <li className={styles.timelineItem}>
                  <div className={styles.timelineEra}>
                    <span className={styles.timelineTitle}>Granadine Confederation/United States of Colombia</span>
                    <span className={styles.timelineYears}>1858 – 1886</span>
                  </div>
                  <p className={styles.timelineDesc}>
                    Two federalist periods granting broad autonomy to sovereign regional states across the Andes and coasts.
                  </p>
                </li>

                <li className={styles.timelineItem}>
                  <div className={styles.timelineEra}>
                    <span className={styles.timelineTitle}>Republic of Colombia (Modern Era)</span>
                    <span className={styles.timelineYears}>1886 – Present</span>
                  </div>
                  <p className={styles.timelineDesc}>
                    Created as a centralized unitary republic under the Constitution of 1886 (with Panama separating in 1903, and modern constitutional reforms adopted in 1991).
                  </p>
                </li>
              </ul>
            </div>

            <figure className={styles.shortCard}>
              <div className={styles.shortWrapper}>
                <iframe
                  src="https://www.youtube.com/embed/h3qHi8CnNUE?autoplay=1&mute=1&loop=1&playlist=h3qHi8CnNUE&controls=0&playsinline=1&rel=0"
                  title="How Colombia's borders changed over time"
                  allow="autoplay; encrypted-media"
                />
              </div>
              <figcaption className={styles.shortCaption}>
                <strong>Territorial Changes (1783–Today):</strong> Contraction from ~3.04M km² under New Granada to 1,141,748 km² today. Video by Spear700.
              </figcaption>
            </figure>
          </div>
        </article>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Pioneers of Colombian Cartography</h2>
        <article className={`${styles.card} ${styles.cardAccentTop}`}>
          <div className={styles.cartographerGrid}>
            <figure className={styles.portraitFigure}>
              <img
                src="Retrato_Agustin_Codazzi.jpg"
                alt="Portrait of cartographer Agustín Codazzi"
                className={styles.portraitImage}
              />
              <figcaption className={styles.portraitCaption}>
                <strong>Agustín Codazzi</strong>
                <br />
                (1793 – 1859)
              </figcaption>
            </figure>

            <div>
              <h3>Agustín Codazzi & The Chorographic Commission</h3>
              <p>
                <strong>Brief History:</strong> Born Giovanni Battista Agostino Codazzi in Lugo, Italy (1793), Codazzi served as an artillery engineer in Napoleon’s army before traveling to South America in 1817 to join Simón Bolívar’s independence campaign. After mapping Venezuela in the 1830s, he was commissioned by the government of New Granada (modern Colombia) in <strong>1850</strong> to lead the <strong>Chorographic Commission (<em>Comisión Corográfica</em>)</strong>—an ambitious nine-year expedition across rugged Andean peaks, dense tropical rainforests, and river basins until his death from malaria in 1859.
              </p>

              <p>
                <strong>Biggest Cartographic Accomplishments:</strong>
              </p>
              <ul className={styles.accomplishmentList}>
                <li>
                  <strong>First Systematic National Survey (1850–1859):</strong> Produced the first instrument-measured topographic, hydrographic, and provincial maps of Colombia’s interior regions, replacing centuries-old colonial approximations.
                </li>
                <li>
                  <strong>Foundational National Atlases:</strong> His field surveys formed the basis for the <em>Carta Geográfica de los Estados Unidos de Colombia</em> (1864) and the landmark <em>Atlas Geográfico e Histórico de la República de Colombia</em> (1889).
                </li>
                <li>
                  <strong>Lasting National Legacy:</strong> Colombia’s official national mapping and geospatial agency—the <strong>Instituto Geográfico Agustín Codazzi (IGAC)</strong>—and a municipality in the Cesar department are named in his honor.
                </li>
              </ul>
            </div>
          </div>
        </article>
      </section>

      {expandedMap && (
        <div
          className={styles.lightboxBackdrop}
          onClick={() => setExpandedMap(null)}
        >
          <div
            className={styles.lightboxContent}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className={styles.lightboxClose}
              onClick={() => setExpandedMap(null)}
              aria-label="Close expanded map"
            >
              ✕
            </button>
            <img
              src={expandedMap.src}
              alt={expandedMap.alt}
              className={styles.lightboxImage}
            />
            <p className={styles.lightboxCaption}>{expandedMap.caption}</p>
          </div>
        </div>
      )}
    </div>
  );
}