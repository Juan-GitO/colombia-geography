import styles from '../../styles/Layout.module.css';

export default function PlateTectonics() {
  return (
    <div>
      <header
        className={styles.imageHeroHeader}
        style={{ backgroundImage: `url('Tolima.jpeg')` }}
      >
        <div className={styles.imageHeroOverlay}>
          <div>
            <span className={styles.badge}>Earth Processes • Topic 2</span>
            <h1 className={styles.imageHeroTitle}>Plate Tectonics, Earthquakes & Volcanoes</h1>
            <p className={styles.imageHeroSubtitle}>
              Active plate boundaries, Andean mountain building, seismic risk, volcanism, and mineral resources.
            </p>
          </div>
          <span className={styles.heroPhotoTag}> Nevado del Tolima (5,215 m) • Central Cordillera</span>
        </div>
      </header>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Tectonic Plates</h2>
        <div className={styles.grid2}>
          <article className={`${styles.card} ${styles.cardAccentTop}`}>
            <div>
              <h3>Plate Boundaries</h3>
              <p>
                Colombia sits between three major tectonic plates where the <strong>Nazca</strong>, <strong>South American</strong>, and <strong>Caribbean</strong> plates collide alongside the <strong>North Andes Microplate</strong>:
              </p>
              <ul className={styles.compactList}>
                <li>
                  <strong>Pacific (Convergent):</strong> The oceanic Nazca Plate subducts eastward beneath western Colombia, uplifting the Andes and fueling volcanoes.
                </li>
                <li>
                  <strong>Caribbean (Oblique/Transform):</strong> The Caribbean Plate grinds eastward along northern Colombia via major strike-slip faults (Oca and Santa Marta–Bucaramanga).
                </li>
              </ul>
            </div>
          </article>

            <article className={`${styles.card} ${styles.cardAccentTop}`}>
            <img
              src="tectonic-plates.png"
              alt="Tectonic plates surrounding Colombia"
              style={{ width: '100%', height: 'auto', borderRadius: '8px', margin: 'auto 0' }}
            />
          </article>
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Rock & Mineral Resources</h2>
        <div className={styles.grid2}>
          <article className={styles.card}>
            <div>
              <h3>Key Resources</h3>
              <ul className={styles.compactList}>
                <li>
                  <strong>Coal & Oil:</strong> Home to Latin America’s largest coal reserves (<em>Cerrejón</em> in La Guajira) plus petroleum in the Llanos and Magdalena valleys.
                </li>
                <li>
                  <strong>Emeralds & Precious Metals:</strong> Hydrothermal veins in Boyacá (Muzo, Chivor) supply <strong>50%–95% of the world’s emeralds</strong>, alongside <strong>gold</strong>, <strong>platinum</strong>, and <strong>nickel</strong> (Cerro Matoso).
                </li>
              </ul>
            </div>
          </article>

          <article className={styles.card}>
            <div>
              <h3>Economic & Environmental Impacts</h3>
              <ul className={styles.compactList}>
                <li>
                  <strong>Jobs:</strong> Supports hundreds of thousands of industrial and artisanal mining jobs; major export destinations include the United States, China, India, the EU, and Switzerland.
                </li>
                <li>
                  <strong>Environmental Impacts:</strong> Informal alluvial gold mining contaminates rivers with mercury and sediment, while open-pit coal mining drives deforestation and water stress in La Guajira.
                </li>
              </ul>
            </div>
          </article>
        </div>
      </section>
      
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Earthquakes</h2>
        <div className={styles.grid2}>
          <article className={styles.card}>
            <div>
              <h3>Notable Historical Earthquakes</h3>
              <ul className={styles.compactList}>
                <li>
                  <strong>1906 Colombia–Ecuador (M8.8):</strong> One of the strongest recorded quakes, triggered a Pacific tsunami that killed 500–1,500 coastal residents.
                </li>
                <li>
                  <strong>1875 Cúcuta (M7.5):</strong> Destructive strike-slip rupture that leveled Cúcuta near the Venezuelan border.
                </li>
                <li>
                  <strong>1983 Popayán (M5.5):</strong> Shallow fault rupture that devastated colonial buildings (~300 deaths) and spurred national seismic codes.
                </li>
                <li>
                  <strong>1999 Armenia (M6.2):</strong> Collapsed unreinforced buildings across the Coffee Axis, killing ~1,900 people.
                </li>
              </ul>
            </div>
          </article>

          <article className={styles.card}>
            <div>
              <h3>Government Preparedness</h3>
              <ul className={styles.compactList}>
                <li>
                  <strong>Seismic Building Code (NSR-10):</strong> Enforces strict earthquake-resistant engineering for all new buildings, hospitals, and bridges.
                </li>
                <li>
                  <strong>24/7 Monitoring (SGC):</strong> The <em>Servicio Geológico Colombiano</em> tracks seismic networks nationwide to issue rapid hazard alerts.
                </li>
                <li>
                  <strong>Drills & Warning Systems (UNGRD):</strong> Operates Pacific tsunami sirens, urban soil-microzonation maps, and the annual nationwide evacuation drill (<em>Simulacro Nacional</em>).
                </li>
              </ul>
            </div>
          </article>
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Major Mountain Ranges</h2>
        <div className={styles.grid3}>
          <article className={styles.card}>
            <div>
              <span className={styles.cordilleraTag}>Western Branch</span>
              <h3>Cordillera Occidental</h3>
              <p>
                Lowest chain (up to <strong>4,764 m</strong> at Cerro Tatamá), formed of accreted oceanic basalts and marine sediments along the Pacific slope.
              </p>
            </div>
          </article>

          <article className={styles.card}>
            <div>
              <span className={styles.cordilleraTag}>Central Volcanic Core</span>
              <h3>Cordillera Central</h3>
              <p>
                Highest volcanic chain, built of crystalline rock crowned by snow-capped peaks like <strong>Nevado del Huila (5,365 m)</strong> and <strong>Nevado del Ruiz (5,321 m)</strong>.
              </p>
            </div>
          </article>

          <article className={styles.card}>
            <div>
              <span className={styles.cordilleraTag}>Eastern Fold Belt</span>
              <h3>Cordillera Oriental</h3>
              <p>
                Widest chain of folded sedimentary rock enclosing high plateaus like the <em>Sabana de Bogotá</em> (~2,650 m) and rising to <strong>5,410 m</strong> (El Cocuy).
              </p>
            </div>
          </article>
        </div>

        <article className={styles.card} style={{ marginTop: '1.25rem' }}>
          <div>
            <h3>Sierra Nevada de Santa Marta & Regional Influence</h3>
            <ul className={styles.compactList}>
              <li>
                <strong>Coastal Massif:</strong> In the north, the isolated <strong>Sierra Nevada de Santa Marta</strong> rises straight from the Caribbean Sea to <strong>5,775 m</strong> (world’s highest coastal range).
              </li>
              <li>
                <strong>Weather & Water:</strong> Elevation creates stacked climate zones (<em>pisos térmicos</em>), while high-altitude <em>páramos</em> capture cloud moisture that feeds the Magdalena and Cauca rivers (supplying &gt;65% of Colombia’s hydropower).
              </li>
              <li>
                <strong>Culture & Trade Barriers:</strong> Steep ranges isolated valleys into distinct regional cultures (<em>Paisa</em>, <em>Valluno</em>, <em>Cundiboyacense</em>), acted as natural fortresses during independence, and still require mega-tunnels like <strong>Túnel de la Línea</strong> to link inland cities with ports.
              </li>
            </ul>
          </div>
        </article>
      </section>
      
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Volcanoes, Regional Impacts & Eruptions</h2>
        <article className={`${styles.card} ${styles.cardAccentTop}`}>
          <div>
            <h3>Major Composite Volcanoes (Stratovolcanoes)</h3>
            <p>
              Along the Pacific Ring of Fire, Colombia’s active volcanoes are steep-sided <strong>composite stratovolcanoes</strong> built from viscous, gas-rich magma above the subducting Nazca Plate:
            </p>

            <div className={styles.tableWrapper}>
              <table className={styles.dataTable}>
                <thead>
                  <tr>
                    <th>Volcano</th>
                    <th>Type & Elevation</th>
                    <th>Notable Activity / Significance</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Nevado del Ruiz</strong></td>
                    <td>Stratovolcano (5,321 m)</td>
                    <td>Ice-capped peak; 1985 eruption triggered lahars that buried Armero (&gt;23,000 deaths)</td>
                  </tr>
                  <tr>
                    <td><strong>Galeras</strong></td>
                    <td>Complex Stratovolcano (4,276 m)</td>
                    <td>Overlooks Pasto; one of Colombia’s most active volcanoes (1993 eruption killed 9)</td>
                  </tr>
                  <tr>
                    <td><strong>Nevado del Huila</strong></td>
                    <td>Stratovolcano (5,365 m)</td>
                    <td>Highest active volcano; 2007–2008 lahars safely mitigated by SGC early warnings</td>
                  </tr>
                  <tr>
                    <td><strong>Nevado del Tolima</strong></td>
                    <td>Stratovolcano (5,215 m)</td>
                    <td>Symmetric snow-capped cone in Los Nevados National Park (featured in header)</td>
                  </tr>
                  <tr>
                    <td><strong>Puracé</strong></td>
                    <td>Stratovolcano (4,650 m)</td>
                    <td>Active summit crater near Popayán in the Coconucos volcanic chain</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </article>
      </section>
    </div>
  );
}
