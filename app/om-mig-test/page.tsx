'use client'

import { motion } from 'motion/react'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import styles from './page.module.css'

const collaborators = [
  { name: 'Digitaliseringsstyrelsen', logo: '/digitaliseringsstyrelsen_rgb.jpg' },
  { name: '3 Danmark', logo: '/3 logo.jpg' },
  { name: 'Peter Justesen', logo: '/peter justesen.png' },
  { name: 'GlobalConnect', logo: '/global connect.png' },
  { name: 'Gentofte Hospital', logo: '/gentofte hospital.jpeg' },
  { name: 'Fredensborg Kommune', logo: '/fredensborg_logo.png' }
]

const credentials = [
  { title: 'Cand.negot. i Kommunikation & HR', detail: 'Syddansk Universitet' },
  { title: 'Certificeret psykoterapeut', detail: 'ID Academy – speciale i stress og relationer' },
  { title: '30+ års erfaring med heste', detail: 'Daglig træning af galopheste' },
  { title: 'Træner galopheste på konkurrenceplan', detail: 'Daglig træning i beslutningstagning under pres og fart' }
]

const approach = [
  {
    title: 'Kongruens under pres',
    description: 'Hesten reagerer på forskellen mellem det, du viser udadtil, og det du mærker indeni. Den træning overfører jeg direkte til situationer, hvor presset er højt og autenticiteten afgørende.'
  },
  {
    title: 'Krop før analyse',
    description: 'Vi registrerer ubalance i kroppen længe før tankerne indhenter os. Gennem arbejdet med hestene træner vi evnen til at mærke og handle på de signaler – i stedet for at overse dem.'
  },
  {
    title: 'Relationer som fundament',
    description: 'Samarbejde, tillid og sunde grænser er ikke blot bløde værdier. Det er de konkrete kompetencer, der afgør, om et team fungerer under pres eller falder fra hinanden.'
  }
]

const testimonial = {
  quote: 'Jeg opdagede mit mod, og med Christinas guidance, uddybende spørgsmål og tilstedeværelse blev det meget tydeligt for mig, hvor subtilt min krop og følelser reagerer. Ofte uden jeg er klar over det.',
  author: 'Anne Marie Valentin, indehaver, Icebreaker Academy'
}

export default function OmMigTestPage() {
  return (
    <>
      <Navigation />
      <main className={styles.main}>

        <section className={styles.hero}>
          <div className={styles.heroImage}>
            <img src="/christina_borreby.jpeg" alt="Christina Borreby - specialist i hesteassisteret lederudvikling" />
          </div>
          <motion.div
            className={styles.heroCopy}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className={styles.heroKicker}>Om mig</p>
            <h1 className={styles.heroName}>Christina<br /><em>Borreby</em></h1>
            <p className={styles.heroCreds}>Cand.negot i Kommunikation &amp; HR · 30+ års erfaring med heste</p>
            <p className={styles.heroDesc}>
              Jeg hjælper ledere, teams og medarbejdere med at finde det, der ikke kan læres i et klasselokale: evnen til at stå roligt i sig selv, også når presset stiger.
            </p>
            <a href="/kontakt" className={styles.heroCta}>
              <span>Book en samtale</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
          </motion.div>
        </section>

        <section className={styles.bioSection}>
          <motion.div
            className={styles.bioText}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className={styles.bioHeading}>Det der ikke kan fakes</h2>
            <p>Min baggrund i kommunikation og HR gav mig forretningsforståelsen. Certificeringen som psykoterapeut gav mig indsigten i, hvad der driver mennesker under overfladen. Men det er 30 års daglig træning med heste, der har givet mig det, ingen uddannelse kan lære dig.</p>
            <p>En hest følger dig kun, hvis din indre og ydre tilstand stemmer overens. Den registrerer øjeblikkeligt, om du er til stede – eller bare lader som om. Den skelner ikke mellem titler og hierarkier, men reagerer udelukkende på din evne til at være kongruent, tydelig og rolig. Også der, hvor frygten melder sig.</p>
            <p>Gennem årene har jeg undervist i mindfulness, trivsel og motivation gennem fysisk aktivitet i en lang række virksomheder. Det arbejde gav mig dyb indsigt i, hvad der rykker mennesker – og hvad der ikke gør. I dag fokuserer jeg udelukkende på min passion: det dybere udviklingsarbejde, hvor hestene er med som spejl og katalysator.</p>
            <p>Den kompetence – at kunne holde fast i sig selv under pres – er præcis det, der adskiller mennesker, der trives i forandring, fra dem der går i stå. Uanset om du er leder, medarbejder eller del af et team.</p>
          </motion.div>

          <motion.div
            className={styles.credentials}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h3 className={styles.credentialsTitle}>Baggrund</h3>
            {credentials.map((item, index) => (
              <div key={index} className={styles.credentialItem}>
                <h4>{item.title}</h4>
                <p>{item.detail}</p>
              </div>
            ))}
          </motion.div>
        </section>

        <section className={styles.trustBar}>
          <div className={styles.trustInner}>
            <span className={styles.trustLabel}>Tidligere samarbejder</span>
            <div className={styles.trustLogos}>
              {collaborators.map((collab, index) => (
                <img key={index} src={collab.logo} alt={collab.name} />
              ))}
            </div>
          </div>
        </section>

        <section className={styles.story}>
          <div className={styles.storyImage}>
            <img src="/christina-gallop.jpg" alt="Christina Borreby rider på hest i galop" />
          </div>
          <div className={styles.storyContent}>
            <motion.div
              className={styles.storyInner}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p className={styles.storyKicker}>Min historie</p>
              <h2>500 kilo ærlig feedback</h2>
              <p>Heste lever i flok med ét konstant spørgsmål: hvem leder vi? De søger ikke den stærkeste, men den mest kongruente. Den der er rolig indeni og tydelig udadtil.</p>
              <p>Når jeg sidder på en galophest i 60 km/t og mister fokus, tager hesten over. Ikke af ondskab – men fordi den ikke kan følge en leder, der ikke er til stede. Det har tvunget mig til dagligt at træne det, de fleste kun taler om: at holde fast i sig selv, også når frygten sætter ind.</p>
              <p className={styles.storyHighlight}>Den træning overfører jeg direkte til mennesker i organisationer. For dynamikken er den samme: følgeskab opstår ikke gennem kontrol, men gennem nærvær, tydelighed og tillid.</p>
            </motion.div>
          </div>
        </section>

        <section className={styles.approach}>
          <motion.div
            className={styles.approachHeader}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2>Min tilgang</h2>
            <p className={styles.approachIntro}>Tre ting, jeg bringer ind i ethvert rum: en hest der aldrig lyver, 30 års træning i at læse kroppens signaler, og en forretningsforståelse der ved, hvad et team faktisk har brug for.</p>
          </motion.div>
          <div className={styles.approachList}>
            {approach.map((item, index) => (
              <motion.div
                key={index}
                className={styles.approachRow}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
              >
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </motion.div>
            ))}
          </div>
        </section>

        <section className={styles.testimonial}>
          <div className={styles.testimonialInner}>
            <motion.blockquote
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p>&ldquo;{testimonial.quote}&rdquo;</p>
              <cite>— {testimonial.author}</cite>
            </motion.blockquote>
          </div>
        </section>

      </main>
      <Footer />
    </>
  )
}
