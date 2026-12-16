'use client'

/* ------------------------------------------------------------------------
   GARMIN BLAZE TIL HESTE — landingsside
   ------------------------------------------------------------------------
   Skjult side: ikke i hovedmenuen, ikke i sitemap, noindex. Beregnet til at
   blive delt direkte (opslag, annoncer, besked til følgere).

   TODO (Christina):
   - Pris/kampagne hos Garmin ændrer sig. Tjek "GARMIN_PRICE_NOTE" og
     opdatér eller fjern kampagneprisen, hvis Garmins juleudsalg er slut.
   - Bekræft om rabatten er 20% af normalprisen eller af den pris, kunden
     ser hos Garmin der og da, og giv evt. kunden et præcist tal i mailen.
   - "BESKED_MODTAGER": formularen sender til samme mail som /kontakt
     (info@christinaborreby.dk). Sig til, hvis det skal være en anden adresse.
   ------------------------------------------------------------------------ */

import { useState } from 'react'
import { motion } from 'motion/react'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'

const CheckIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
  </svg>
)

const ArrowIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M5 12h14M12 5l7 7-7 7" />
  </svg>
)

const pillars = [
  {
    number: '01',
    label: 'Restitutionen',
    title: 'Restitutionspuls mellem togterne',
    lead: 'Hvor hurtigt pulsen falder, fortæller mere end hvor højt den kom op.',
    body: [
      'Jeg kigger på, hvor hurtigt Maestros puls falder, efter han har arbejdet hårdt. Falder den hurtigt tilbage mod hvile, er kroppen med. Falder den langsomt, er det et tegn på, at formen endnu ikke er der, eller at han er mere presset end han viser udadtil.',
      'Jeg sammenligner restitutionen fra gang til gang, så jeg kan se, om den bliver hurtigere hen over en træningsperiode. Det er den linje, der viser mig, om formen reelt går den rigtige vej, ikke kun om det seneste arbejde føltes godt.'
    ],
    points: [
      'Restitutionstiden sammenlignes fra arbejde til arbejde',
      'En faldende kurve er det klareste tegn på bedre form',
      'Et langsomt fald får mig til at holde igen, selvom han ser frisk ud'
    ]
  },
  {
    number: '02',
    label: 'Dagsformen',
    title: 'Hvilepuls, før vi går i gang',
    lead: 'Hans puls, inden vi starter, er ofte med til at afgøre, om dagens arbejde bliver hårdt eller let.',
    body: [
      'Før jeg lægger dagens træning, tjekker jeg hans hvilepuls. Ligger den højere end den plejer, uden en åbenlys grund, bliver det en let dag eller en pause i stedet, selvom planen oprindeligt sagde noget andet.',
      'Det minder mig om det, jeg ser hos ledere, jeg arbejder med: kroppen melder ofte tilbage, før vi selv har fundet ordene. Hos Maestro kan jeg bare se det på et tal i stedet for at gætte mig til det.'
    ],
    points: [
      'Hvilepuls tjekkes, inden dagens arbejde planlægges',
      'En forhøjet hvilepuls ændrer planen, uanset hvad kalenderen siger',
      'Formålet er at træne ham op, ikke ned'
    ]
  },
  {
    number: '03',
    label: 'Bevægelsen',
    title: 'Skridtlængde som tidligt varsel',
    lead: 'Et par centimeter mindre i hvert skridt er ofte det første, jeg kan måle, ikke det første, jeg kan se.',
    body: [
      'Sensoren viser mig hans skridtlængde og gangart under arbejdet. Når den falder uden en oplagt grund, er det ofte et tidligt tegn på en spænding i ryg, bækken eller nakke, længe før han bliver direkte øm eller ujævn at ride.',
      'Så bestiller jeg tid hos kiropraktoren, før det bliver et problem, i stedet for bagefter. Samme tankegang som med pulsen: tallene fanger det, kroppen endnu ikke har råbt højt op om.'
    ],
    points: [
      'Skridtlængde og gangart følges under hvert arbejde',
      'Et fald uden åbenlys grund er et signal, ikke en facitliste',
      'Behandling bookes som forebyggelse, ikke som brandslukning'
    ]
  }
]

type SubmitStatus = 'idle' | 'success' | 'error'

export default function GarminBlazeHestePage(): React.JSX.Element {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<SubmitStatus>('idle')
  const [formLoadTime] = useState(() => Date.now())

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    setIsSubmitting(true)
    setSubmitStatus('idle')

    const formData = new FormData(form)
    const data = {
      name: formData.get('name'),
      email: formData.get('email'),
      phone: formData.get('phone'),
      message: formData.get('message'),
      topic: 'Garmin Blaze - 20% rabat',
      formType: 'garmin-blaze-heste',
      _honeypot: formData.get('website'),
      _loadTime: formLoadTime,
    }

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })

      if (response.ok) {
        setSubmitStatus('success')
        form.reset()
      } else {
        setSubmitStatus('error')
      }
    } catch {
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <>
      <Navigation />
      <main>

      {/* Hero */}
      <section className="maestro-hero">
        <div className="maestro-hero-bg">
          <img src="/christina-gallop.jpg" alt="Christina Borreby i galop på The Maestro under træning" />
        </div>
        <div className="maestro-hero-overlay" />
        <div className="maestro-hero-content">
          <motion.div
            className="maestro-hero-text"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="section-label">Garmin Blaze™ til heste</p>
            <h1>Tallene bag fornemmelsen</h1>
            <p className="maestro-hero-tagline">Sådan bruger jeg en pulssensor i den daglige træning af The Maestro</p>
            <div className="gb-badge-row">
              <span className="gb-badge">Puls og restitution</span>
              <span className="gb-badge">Skridt og gangart</span>
              <span className="gb-badge">25 timers batteri</span>
            </div>
            <p className="maestro-hero-desc">
              Jeg har trænet galopheste, hvor der er mange penge og høje resultater på spil. Der lærer man
              hurtigt, hvor meget en fornemmelse kan tage fejl. I dag sidder der en lille sensor på halen på
              Maestro, hver gang han er ude, og den har ikke erstattet fornemmelsen. Den har givet mig noget
              at holde den op imod.
            </p>
            <div className="maestro-hero-buttons">
              <a href="#rabat" className="cta-button">
                <span>Få 20% rabat</span>
                <ArrowIcon />
              </a>
              <a
                href="https://www.garmin.com/da-DK/p/1277934/pn/010-02922-01/"
                target="_blank"
                rel="noopener noreferrer"
                className="cta-button cta-button-secondary maestro-cta-ghost"
              >
                <span>Se produktet hos Garmin</span>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Baggrund */}
      <section className="maestro-intro">
        <div className="maestro-container">
          <div className="maestro-intro-grid">
            <motion.div
              className="maestro-intro-text"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <p className="section-label">Baggrund</p>
              <h2>Fra fornemmelse til tal</h2>
              <p className="maestro-lead">
                Jeg stod med den samme vurdering, som de fleste rytter gør: var han frisk, eller var han
                presset? Nu har jeg tre tal at holde fornemmelsen op imod.
              </p>
              <p>
                Garmin Blaze er en rem med en sensor, der sidder på undersiden af hestens hale. Den måler puls,
                skridt og gangart, mens hesten arbejder, og viser mig bagefter, hvor hurtigt Maestro kom ned i
                puls igen.
              </p>
              <p>
                Jeg kigger stadig på, hvordan han bevæger sig, og hvordan han virker, når jeg kommer ud til ham
                om morgenen. Men nu har jeg tre tal, der bekræfter eller udfordrer den fornemmelse: hvor hurtigt
                pulsen falder efter arbejde, hvad hvilepulsen er den dag, og om skridtlængden har ændret sig.
              </p>
            </motion.div>

            <motion.div
              className="maestro-intro-visual"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.15 }}
            >
              <div className="maestro-intro-frame">
                <img src="/maestro-field.jpg" alt="The Maestro i løb, forrest i feltet" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* De tre ting jeg bruger den til */}
      <section className="maestro-path">
        <div className="maestro-container-wide">
          <motion.div
            className="maestro-section-header"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="section-label">I praksis</p>
            <h2>Det jeg faktisk bruger den til</h2>
            <p className="maestro-section-intro">
              Ikke alt data er lige vigtigt. Det her er de tre ting, jeg selv kigger på, hver gang Maestro har
              været ude.
            </p>
          </motion.div>

          <div className="maestro-pillars">
            {pillars.map((pillar, index) => (
              <motion.article
                key={index}
                className="maestro-pillar"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <div className="maestro-pillar-aside">
                  <span className="maestro-pillar-number">{pillar.number}</span>
                  <p className="maestro-pillar-label">{pillar.label}</p>
                </div>
                <div className="maestro-pillar-content">
                  <h3>{pillar.title}</h3>
                  <p className="maestro-pillar-lead">{pillar.lead}</p>
                  {pillar.body.map((paragraph, i) => (
                    <p key={i}>{paragraph}</p>
                  ))}
                  <ul className="maestro-pillar-points">
                    {pillar.points.map((point, i) => (
                      <li key={i}>
                        <CheckIcon />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Om sensoren */}
      <section className="maestro-intro">
        <div className="maestro-container">
          <div className="maestro-intro-grid">
            <motion.div
              className="gb-product-images"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <div className="maestro-intro-frame">
                <img src="/garmin-blaze-sensor.jpg" alt="Garmin Blaze sensor og halerem, set forfra" />
              </div>
              <div className="maestro-intro-frame">
                <img src="/garmin-blaze-halerem.jpg" alt="Garmin Blaze sensor, set fra siden" />
              </div>
            </motion.div>

            <motion.div
              className="maestro-intro-text"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.15 }}
            >
              <p className="section-label">Om sensoren</p>
              <h2>Sådan er den bygget</h2>
              <p>
                Blaze er en vaskbar neopren-halerem med velcrostropper og en aftagelig sensor, der nemt tages af
                igen til rengøring og opladning. Den optiske pulsmåler sidder på undersiden af halen og kræver
                ingen forberedelse af huden.
              </p>
              <ul className="gb-spec-list">
                <li><CheckIcon /><span>Puls, restitution og tid i pulszoner</span></li>
                <li><CheckIcon /><span>Skridt, gangart og distance</span></li>
                <li><CheckIcon /><span>Hudtemperatur og varmescore til sikker ridning i varme</span></li>
                <li><CheckIcon /><span>Op til 25 timers batteritid</span></li>
                <li><CheckIcon /><span>Flere hesteprofiler i samme app</span></li>
                <li><CheckIcon /><span>Parres til mobil eller kompatibelt Garmin-ur via Bluetooth</span></li>
              </ul>
              <a
                href="https://www.garmin.com/da-DK/p/1277934/pn/010-02922-01/"
                target="_blank"
                rel="noopener noreferrer"
                className="gb-spec-link"
              >
                Alle specifikationer hos Garmin ↗
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Sådan ser data ud */}
      <section className="gb-app-section">
        <div className="maestro-container-wide">
          <motion.div
            className="maestro-section-header"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="section-label">Appen</p>
            <h2>Sådan ser det ud, når man kigger efter</h2>
            <p className="maestro-section-intro">
              Skærmbilleder fra Garmins egen app, ikke Maestros tal, men præcis de målinger jeg selv holder øje
              med efter hver tur: puls, skridt og gangart.
            </p>
          </motion.div>

          <div className="gb-app-grid">
            <motion.div
              className="gb-app-item"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <img src="/garmin-blaze-app-data.jpg" alt="Garmin Blaze app, der viser puls, skridt og gangart under en galoptur" />
              <p className="gb-app-caption">Puls, maks. puls og pulszone, skridt pr. minut og gangart, live under arbejdet.</p>
            </motion.div>
            <motion.div
              className="gb-app-item"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <img src="/garmin-blaze-aktivitetsoversigt.jpg" alt="Garmin Blaze aktivitetsoversigt efter en tur, med puls, distance og hudtemperatur" />
              <p className="gb-app-caption">Opsummeringen bagefter: varighed, distance, maks. og gennemsnitlig puls, hvilepuls og hudtemperatur.</p>
            </motion.div>
            <motion.div
              className="gb-app-item"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <img src="/garmin-fenix8-ur.jpg" alt="Garmin fēnix 8 smartwatch, kompatibelt med Blaze appen" />
              <p className="gb-app-caption">Har du i forvejen et kompatibelt Garmin-ur, som fēnix 8 her, kan du også se data direkte på håndleddet. Det er ikke nødvendigt: appen på telefonen viser det hele.</p>
            </motion.div>
          </div>
          <p className="gb-app-disclaimer">Produktbilleder og skærmbilleder: Garmin</p>
        </div>
      </section>

      {/* Tilbud og formular */}
      <section className="gb-offer-section" id="rabat">
        <div className="maestro-container-wide">
          <motion.div
            className="maestro-section-header"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="section-label">Tilbud</p>
            <h2>20% rabat til dig, der vil prøve den</h2>
          </motion.div>

          <div className="gb-offer-grid">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="gb-price-box">
                <span className="gb-price-old">Vejl. 4.649 kr</span>
                <p className="gb-price-new">3.999 kr</p>
                <p className="gb-price-note">
                  Garmins egen pris pt. på Blaze helsesystem til heste, varenr. 010-02922-01. Garmin kører
                  løbende kampagner, så tjek altid den aktuelle pris på deres side, før du bestiller.
                </p>
                <ul className="gb-offer-list">
                  <li><CheckIcon /><span>Fri fragt fra Garmin ved køb over 300 kr</span></li>
                  <li><CheckIcon /><span>Sendes typisk inden for 1-3 hverdage</span></li>
                </ul>
              </div>
              <p className="gb-offer-copy">
                Skriv til mig, så sender jeg dig koden til 20% rabat oven i, og et par praktiske tips til
                opsætning og de første ture, baseret på det jeg selv har lært med Maestro.
              </p>
            </motion.div>

            <motion.div
              className="gb-form-card"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              {submitStatus === 'success' ? (
                <div className="form-success-card">
                  <div className="form-success-card-icon">
                    <svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12" /></svg>
                  </div>
                  <h3>Tak for din henvendelse</h3>
                  <p>Jeg sender dig rabatkoden på mail hurtigst muligt.</p>
                </div>
              ) : (
                <>
                  <h3>Få din rabatkode</h3>
                  <p>Udfyld felterne, så vender jeg tilbage på mail.</p>
                  <form onSubmit={handleSubmit}>
                    <div style={{ position: 'absolute', left: '-9999px', opacity: 0, height: 0, overflow: 'hidden' }} aria-hidden="true">
                      <label htmlFor="website-garmin">Website</label>
                      <input type="text" id="website-garmin" name="website" tabIndex={-1} autoComplete="off" />
                    </div>
                    <div className="form-group">
                      <label htmlFor="gb-name">Navn *</label>
                      <input type="text" id="gb-name" name="name" required />
                    </div>
                    <div className="form-row">
                      <div className="form-group">
                        <label htmlFor="gb-email">E-mail *</label>
                        <input type="email" id="gb-email" name="email" required />
                      </div>
                      <div className="form-group">
                        <label htmlFor="gb-phone">Telefon</label>
                        <input type="tel" id="gb-phone" name="phone" />
                      </div>
                    </div>
                    <div className="form-group">
                      <label htmlFor="gb-message">Besked</label>
                      <textarea
                        id="gb-message"
                        name="message"
                        rows={2}
                        placeholder="Skriv endelig hvilken hest det er til..."
                      />
                    </div>
                    <button type="submit" className="cta-button form-button" disabled={isSubmitting}>
                      <span>{isSubmitting ? 'Sender...' : 'Send og få rabatkode'}</span>
                      <ArrowIcon />
                    </button>
                    {submitStatus === 'error' && (
                      <p className="form-error">Der opstod en fejl. Skriv til <a href="mailto:info@christinaborreby.dk">info@christinaborreby.dk</a> eller ring på <a href="tel:+4522471247">22 47 12 47</a></p>
                    )}
                  </form>
                </>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      </main>
      <Footer hideCta />
    </>
  )
}
