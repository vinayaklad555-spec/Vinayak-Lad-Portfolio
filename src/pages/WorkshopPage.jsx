import monarchButterfly from '../assets/Animated Monarch Butterfly Flap Cycle.gif'
import blueButterfly from '../assets/Animated Blue Butterfly Wingbeats (1).gif'
import shinchan from '../assets/Shinchan gif.svg'
import resumeButton from '../assets/Dowonload Reusme button State=Primary.svg'
import resumeButtonHover from '../assets/Dowonload Reusme button State=hover.svg'
import resumePdf from '../assets/Vinayak Lad - Product Designer Resume (1).pdf'
import emailButton from '../assets/Email me button State=Secondary.svg'
import emailButtonHover from '../assets/Email me button State=Hover.svg'
import lokalogyProject from '../assets/Lokalogy full project.png'
import fitlifeProject from '../assets/Fitlife.png'
import greenSwiftProject from '../assets/Green swift.png'
import handIphonePreview from '../assets/Hand and iPhone 16 Pro preview.gif'
import whatIBringBg from '../assets/What I bring BG.svg'
import experienceBg from '../assets/Expreience BG.svg'
import bookYayati from '../assets/Mockup.svg'
import bookApurvai from '../assets/Mockup-1.svg'
import bookVyakti from '../assets/Mockup-2.svg'
import bookAsami from '../assets/Mockup-3.svg'
import bookFakira from '../assets/Mockup-4.svg'
import bookAikSakhe from '../assets/Mockup-5.svg'
import bookDost from '../assets/Mockup-6.svg'
import recentAlbumOne from '../assets/Album 1.svg'
import recentAlbumTwo from '../assets/Album 2.svg'
import recentAlbumThree from '../assets/Album 3.svg'
import SectionHeading from '../components/ui/SectionHeading.jsx'
import SectionDescription from '../components/ui/SectionDescription.jsx'
import SiteHeader from '../components/layout/SiteHeader.jsx'
import ContactSection from '../sections/ContactSection.jsx'
import './workshop-page.css'

const teamSkills = [
  ['Tools', 'Figma, Adobe, Pencil & paper, Claude Code, ChatGPT, Framer, Notion'],
  ['Methods', 'User research, Design systems, Prototyping, Workshop facilitation, Funnel analysis, IA, 0→1'],
  ['Domains', 'B2B, SaaS, Fintech, AI products, Mobile commerce, Internal tooling, Evaluation'],
]

const experience = [
  {
    date: 'OCT 2025 – PRESENT',
    company: 'GROWVE Retail & Management Services',
    role: 'Lead UI/UX & Product Designer',
    details: [
      'Independently led end-to-end product design across multiple SaaS platforms, logistics solutions, and mobile applications.',
      'Growve Supplier & Seller Platforms: Designed CRM experiences for both US suppliers and Indian sellers, covering dashboards, workflows, and platform interfaces.',
      'Growve Logistics: Designed the complete website, CRM platform, and mobile application experiences for both Seller and Supplier sides.',
      'Leadley: Independently designed the mobile application screens, admin CRM dashboard, and marketing website for a mobile-first sales CRM product.',
      'YourDartExpress: Designed the complete website experience, including layouts, visual direction, and UI components.',
      'Built comprehensive design systems from scratch to maintain consistency across multiple products and platforms.',
      'Handled user flows, information architecture, wireframes, interactive prototypes, high-fidelity UI, and responsive design.',
      'Contributed to product branding and launch activities through marketing creatives and social media designs.',
    ],
  },
  {
    date: 'JUL 2024 – SEP 2025',
    company: 'Hynt Mobile App',
    role: 'UI/UX & Product Designer',
    details: [
      'Independently designed the complete mobile application UI, from user flows and wireframes to high-fidelity screens and interactive prototypes.',
      'Designed the website, ensuring a consistent visual language across web and mobile platforms.',
      'Created marketing and promotional graphics, including banners, social media creatives, and visual assets.',
      'Designed digital cards and other brand-related graphics to maintain a cohesive visual identity.',
      'Managed the end-to-end design process independently, from understanding requirements to delivering final design assets.',
    ],
  },
]

const books = [
  { title: 'Yayati', author: 'V. S. Khandekar', image: bookYayati },
  { title: 'Apurvai', author: 'Pu La Deshpande', image: bookApurvai },
  { title: 'Vyakti Ani Valli', author: 'Pu La Deshpande', image: bookVyakti },
  { title: 'Asa Mi Asami', author: 'Pu La Deshpande', image: bookAsami },
  { title: 'Fakira', author: 'Anna Bhau Sathe', image: bookFakira },
  { title: 'Aik Sakhe', author: 'Va Pu Kale', image: bookAikSakhe },
  { title: 'Dost', author: 'Va Pu Kale', image: bookDost },
]

const recentAlbums = [
  { image: recentAlbumOne, title: 'Luv Is Rage 2', artist: 'Lil Uzi Vert' },
  { image: recentAlbumTwo, title: 'True 2 Myself', artist: 'Lil Tjay' },
  { image: recentAlbumThree, title: 'My Turn', artist: 'Lil Baby' },
]

function WorkshopPage() {
  return (
    <div className="workshop-page">
      <SiteHeader />
      <main className="workshop-main">
        <section className="workshop-hero" aria-labelledby="workshop-title">
          <img className="workshop-hero__butterfly" src={monarchButterfly} alt="" aria-hidden="true" />
          <SectionHeading as="h1" title="Workshop" id="workshop-title" />
          <SectionDescription className="workshop-hero__description">
            A home for side projects, spontaneous ideas, and creative rabbit holes. Think of it as a living design dump where I explore, create, and occasionally obsess over new directions. Scroll down to discover more of the work that fuels my curiosity.
          </SectionDescription>
          <div className="workshop-hero__actions">
            <a className="workshop-button" href={resumePdf} target="_blank" rel="noreferrer" aria-label="Open resume PDF in a new tab">
              <img className="workshop-button__default" src={resumeButton} alt="" />
              <img className="workshop-button__hover" src={resumeButtonHover} alt="" />
              <span className="workshop-button__shine" aria-hidden="true" />
            </a>
            <a className="workshop-button" href="mailto:vinayaklad796@gmail.com" aria-label="Email me">
              <img className="workshop-button__default" src={emailButton} alt="" />
              <img className="workshop-button__hover" src={emailButtonHover} alt="" />
              <span className="workshop-button__shine" aria-hidden="true" />
            </a>
          </div>
          <img className="workshop-hero__shinchan" src={shinchan} alt="Shinchan dancing." />
        </section>
        <section className="workshop-projects" aria-label="Selected workshop projects">
          <div className="workshop-projects__track">
            {[0, 1].map((copy) => (
              <div className="workshop-projects__set" key={copy} aria-hidden={copy === 1}>
                <article className="workshop-project workshop-project--long" aria-label="Lokalogy full page design preview">
                  <div className="workshop-project__window">
                    <img className="workshop-project__scroll-image" src={lokalogyProject} alt="Lokalogy website full page preview" />
                  </div>
                </article>
                <article className="workshop-project" aria-label="Hand and iPhone 16 Pro product preview">
                  <div className="workshop-project__window">
                    <img src={handIphonePreview} alt="Hand holding an iPhone showing the Hydr8 app" />
                  </div>
                </article>
                <article className="workshop-project workshop-project--long workshop-project--fitlife" aria-label="Fitlife full page design preview">
                  <div className="workshop-project__window">
                    <img className="workshop-project__scroll-image" src={fitlifeProject} alt="Fitlife mobile app full page preview" />
                  </div>
                </article>
                <article className="workshop-project" aria-label="Green Swift app preview">
                  <div className="workshop-project__window">
                    <img src={greenSwiftProject} alt="Green Swift grocery app screens" />
                  </div>
                </article>
              </div>
            ))}
          </div>
        </section>
        <section className="workshop-details" aria-label="Skills and experience">
          <img className="workshop-details__butterfly" src={blueButterfly} alt="" aria-hidden="true" />
          <article className="workshop-retro-window workshop-retro-window--skills">
            <img className="workshop-retro-window__bg" src={whatIBringBg} alt="" aria-hidden="true" />
            <div className="workshop-retro-window__content">
              <header className="workshop-retro-window__bar">
                <span className="workshop-retro-window__star" aria-hidden="true">★</span>
                <h2>WHAT I BRING TO THE TEAM</h2>
                <span className="workshop-retro-window__controls" aria-hidden="true">
                  <i>_</i><i>□</i><i>×</i>
                </span>
              </header>
              <dl className="workshop-skills">
                {teamSkills.map(([label, value]) => (
                  <div className="workshop-skills__row" key={label}>
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </article>

          <article className="workshop-retro-window workshop-retro-window--experience">
            <img className="workshop-retro-window__bg" src={experienceBg} alt="" aria-hidden="true" />
            <div className="workshop-retro-window__content">
              <header className="workshop-retro-window__bar">
                <span className="workshop-retro-window__star" aria-hidden="true">★</span>
                <h2>EXPERIENCE</h2>
                <span className="workshop-retro-window__controls" aria-hidden="true">
                  <i>_</i><i>□</i><i>×</i>
                </span>
              </header>
              <div className="workshop-experience">
                {experience.map((job) => (
                  <section className="workshop-experience__job" key={job.company}>
                    <div className="workshop-experience__heading">
                      <p className="workshop-experience__date">{job.date}</p>
                      <h3>{job.company}</h3>
                      <p className="workshop-experience__role">{job.role}</p>
                    </div>
                    <ul>
                      {job.details.map((detail) => <li key={detail}>{detail}</li>)}
                    </ul>
                  </section>
                ))}
              </div>
            </div>
          </article>
        </section>
        <section className="workshop-reading" aria-labelledby="workshop-reading-title">
          <SectionHeading title="Reading" id="workshop-reading-title" />
          <div className="workshop-reading__viewport">
            <div className="workshop-reading__track">
              {[0, 1].map((copy) => (
                <div className="workshop-reading__set" key={copy} aria-hidden={copy === 1}>
                  {books.map((book) => (
                    <article className="workshop-book" key={`${copy}-${book.title}`}>
                      <img src={book.image} alt={`${book.title} book cover`} />
                      <h3>{book.title}</h3>
                      <p>{book.author}</p>
                    </article>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>
        <section className="workshop-favorites" aria-labelledby="workshop-favorites-title">
          <SectionHeading title="Recent fav" id="workshop-favorites-title" />
          <div className="workshop-favorites__grid">
            {recentAlbums.map((album) => (
              <img
                className="workshop-favorites__album"
                key={album.title}
                src={album.image}
                alt={`${album.title} by ${album.artist}`}
                loading="lazy"
              />
            ))}
          </div>
        </section>
      </main>
      <ContactSection />
    </div>
  )
}

export default WorkshopPage
