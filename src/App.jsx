import { useEffect, useRef, useState } from 'react'
import { profile, categories, projects, gallery } from './data/portfolio'
import './App.css'
import CreditCaseStudy from './CreditCaseStudy'
import { Link, Route, Routes, useParams, useLocation, useNavigationType, useNavigate } from 'react-router-dom'

const asset = path => path ? (/^https?:\/\//i.test(path) ? path : `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`) : ''
const readTab = () => {
    const tab = new URLSearchParams(window.location.search).get('work');
    return categories.some(c => c.id === tab) ? tab : 'ux';
}

function Cover({ project }) {
    const isCredit = project.id === 'digitized-credit';

    return project.cover && !isCredit ? (
        <img
            className="project-cover"
            src={asset(project.cover)}
            alt={`${project.title} preview`}
        />
    ) : (
        <div className="project-cover placeholder">
            <div className="laptop">
                <div className="screen">

                    {isCredit ? (
                        <img
                            className="laptop-screen-image"
                            src={asset('images/credit/dashboard.png')}
                            alt="Credit Management Dashboard"
                        />
                    ) : (
                        <>
                            <div className="screen-top" />
                            <div className="screen-layout">
                                <div />
                                <section>
                                    <i />
                                    <i />
                                    <i />
                                    <i />
                                </section>
                            </div>
                        </>
                    )}

                </div>

                <div className="keyboard" />
            </div>

            <span>
                {isCredit
                    ? 'CREDIT MANAGEMENT SYSTEM'
                    : 'PROJECT PREVIEW · COMING SOON'}
            </span>
        </div>
    );
}

function ProjectCard({ project }) {
  const destination = `/case-study/${project.id}`
  const location = useLocation()
  const returnState = { from: location.pathname + window.location.search + location.hash, scroll: window.scrollY }
  const navigate = useNavigate()
  const remember = (event) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    navigate(destination, { state: { from: location.pathname + window.location.search + window.location.hash, scroll: window.scrollY } })
  }
  return <article className="project"><div className="project-copy"><h3>{project.title}</h3><p>{project.description}</p>{project.metric && <div className="metric"><strong>{project.metric}</strong> {project.metricLabel}</div>}<Link className="primary" to={destination} state={returnState} onClick={remember}>{project.category === 'business' ? 'View SRS' : 'Open case study'} <span aria-hidden="true">↗</span></Link></div><Link className="cover-button" to={destination} state={returnState} onClick={remember} aria-label={`View ${project.title}`}><Cover project={project}/></Link></article>
}

function DetailDialog({ item, onClose }) {
  const ref = useRef(null)
  useEffect(() => { const dialog = ref.current; dialog.showModal(); const previous = document.body.style.overflow; document.body.style.overflow = 'hidden'; return () => { document.body.style.overflow = previous; if (dialog.open) dialog.close() } }, [])
  return <dialog ref={ref} className="detail" onCancel={e => { e.preventDefault(); onClose() }} onClick={e => { if (e.target === e.currentTarget) onClose() }}><div className="detail-inner"><button className="close" onClick={onClose} aria-label="Close preview">×</button><p className="eyebrow">{item.category === 'business' ? 'Business analysis' : item.image ? 'Creative gallery' : 'UX case study'}</p><h2>{item.title}</h2><p>{item.description}</p>{item.image ? <img className="detail-image" src={asset(item.image)} alt={item.title}/> : <Cover project={item}/>} {item.sections?.map((section, i) => <section className="case-section" key={i}><h3>{section.heading}</h3><p>{section.text}</p>{section.image && <img className="detail-image" src={asset(section.image)} alt={section.heading}/>}</section>)}<div className="detail-actions">{item.prototypeUrl && <a className="primary" href={asset(item.prototypeUrl)} target="_blank" rel="noreferrer">Launch working prototype ↗</a>}{item.pdf && <a className="primary" href={asset(item.pdf)} target="_blank" rel="noreferrer">Open PDF ↗</a>}</div>{!item.image && !item.sections?.length && !item.prototypeUrl && !item.pdf && <p className="pending">Full project documentation is coming soon.</p>}</div></dialog>
}

function PortfolioHeader({ casePage = false, backUrl = '/#work' }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const header = useRef(null)
  const toggle = useRef(null)
  const location = useLocation()
  useEffect(() => { setMenuOpen(false) }, [location.pathname, location.search, location.hash])
  useEffect(() => {
    if (!menuOpen) return
    const outside = e => { if (!header.current?.contains(e.target)) setMenuOpen(false) }
    const escape = e => { if (e.key === 'Escape') { setMenuOpen(false); toggle.current?.focus() } }
    document.addEventListener('pointerdown', outside)
    document.addEventListener('keydown', escape)
    return () => { document.removeEventListener('pointerdown', outside); document.removeEventListener('keydown', escape) }
  }, [menuOpen])
  const links = [['About', 'about'], ['My Work', 'work'], ['Experience', 'experience'], ['Contact', 'contact']]
  const goHome = e => {
    setMenuOpen(false)
    e.preventDefault()
    window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
  }
  return <header ref={header} className={`nav wrap${menuOpen ? ' menu-open' : ''}`}>
    {casePage ? <Link className="brand" to="/">{profile.name}</Link> : <a className="brand" href="#home" onClick={goHome}>{profile.name}</a>}
    <button ref={toggle} type="button" className="mobile-menu-toggle" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} aria-controls="portfolio-navigation" onClick={() => setMenuOpen(v => !v)}>
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">{menuOpen ? <path d="M6 6l12 12M18 6L6 18"/> : <path d="M4 6h16M4 12h16M4 18h16"/>}</svg>
    </button>
    <nav id="portfolio-navigation" aria-label="Main navigation">
      {links.map(([label, id]) => casePage ? <Link key={id} to={id === 'work' ? backUrl : `/#${id}`} onClick={() => setMenuOpen(false)}>{label}</Link> : <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>{label}</a>)}
      <a href={asset('documents/resume.pdf')} target="_blank" rel="noopener noreferrer" onClick={() => setMenuOpen(false)}>Resume ↗</a>
    </nav>
  </header>
}

function HomePage() {
  const location = useLocation()
  const navigate = useNavigate()
  const [active, setActive] = useState(readTab)
  const [detail, setDetail] = useState(null)
  const tabs = useRef([])
  useEffect(() => { setActive(readTab()) }, [location.search])
function selectTab(id) {
    if (id !== active) {
        setActive(id);

        const url = new URL(window.location.href);
        url.searchParams.set('work', id);
        navigate({ pathname: location.pathname, search: url.search, hash: '' }, { preventScrollReset: true });
    }

    requestAnimationFrame(() => {
        const workSection = document.getElementById('work');
        const navbar = document.querySelector('.nav');

        if (!workSection) return;

        const offset = (navbar?.offsetHeight || 90) + 20;
        const position = workSection.getBoundingClientRect().top;

        if (position > offset + 10) {
            const start = window.scrollY;
            const target = start + position - offset;
            const distance = target - start;
            const duration = 800;
            const startTime = performance.now();

            if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
                window.scrollTo({ top: target, behavior: 'instant' });
                return;
            }

            function animateScroll(currentTime) {
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);
                const ease = 1 - Math.pow(1 - progress, 3);

                window.scrollTo({
                    top: start + distance * ease,
                    behavior: 'instant'
                });

                if (progress < 1) {
                    requestAnimationFrame(animateScroll);
                }
            }

            requestAnimationFrame(animateScroll);
        }
    });
}
  function tabKeys(e, i) { let next; if (e.key === 'ArrowRight') next = (i+1)%categories.length; else if (e.key === 'ArrowLeft') next = (i+categories.length-1)%categories.length; else if (e.key === 'Home') next = 0; else if (e.key === 'End') next = categories.length-1; else return; e.preventDefault(); selectTab(categories[next].id); tabs.current[next]?.focus({preventScroll:true}) }
  return <><div className="top-wash"><PortfolioHeader/><main id="home"><section className="hero wrap" aria-label="Introduction"><div className="hero-main"><img className="portrait" src={asset(profile.photo)} alt={profile.name}/><div><p className="intro">I’m <strong>{profile.name}.</strong></p><h1>I simplify complex problems<br className="desktop-break"/> through <em>UX design</em><br className="desktop-break"/> and <em>business thinking.</em></h1></div></div><div className="hero-bottom"><div className="status"><span className="status-dot"/>{profile.status}</div><a className="secondary" href="#work">↓ &nbsp; See my work</a></div></section></main></div><div className="wrap"><section id="work" className="work" aria-label="My work"><div className="tabs" role="tablist" aria-label="Portfolio categories">{categories.map((c,i) => <button key={c.id} ref={el=>{tabs.current[i]=el}} role="tab" id={`tab-${c.id}`} aria-selected={active===c.id} aria-controls="work-panel" tabIndex={active === c.id || (!active && i === 0) ? 0 : -1} onClick={()=>selectTab(c.id)} onKeyDown={e=>tabKeys(e,i)}><span>{c.label}</span></button>)}</div><div hidden={!active} key={active} id="work-panel" role="tabpanel" aria-labelledby={`tab-${active}`} tabIndex={0} className="work-panel">{active === 'creative' ? gallery.length ? <div className="gallery">{gallery.map(item=><button key={item.id} onClick={()=>setDetail(item)}><img src={asset(item.image)} alt={item.title}/><strong>{item.title}</strong><p>{item.description}</p></button>)}</div> : <div className="empty"><p className="eyebrow">Creative gallery</p><h3>A space for visual explorations.</h3><p>New work will be added soon.</p></div> : projects.filter(p=>p.category===active).map(p=><ProjectCard key={p.id} project={p}/>)}</div></section><section id="about" className="info-section"><p className="eyebrow">01 / About me</p><div className="info-grid"><h2>Design with purpose.<br/><em>Think beyond the screen.</em></h2><div><p>I’m a UX designer with over one year of experience creating user-centered digital products, from research to interactive prototypes. My background in Business Information Systems helps me connect user needs with business goals.</p><p>I enjoy understanding complex problems, collaborating with teams and continuously learning to create meaningful digital experiences.</p><div className="chips">{['User research','Interaction design','Wireframing','Prototyping','Business analysis','Figma'].map(s=><span key={s}>{s}</span>)}</div></div></div></section><section id="experience" className="info-section"><p className="eyebrow">02 / Experience</p><h2>Where I’ve been learning and building.</h2><article className="experience"><div><h3>UX Designer Intern</h3><p>Fintelex (Pvt) Ltd</p></div><span>2025 — Present</span><p>Contributed to the end-to-end design of 6+ digital products, conducting research, creating user flows and prototypes, and collaborating with product managers, developers and stakeholders.</p></article><article className="experience"><div><h3>BSc (Hons) in Business Information Systems</h3><p>University of Sri Jayewardenepura</p></div><span>2022 — 2025</span></article><p className="eyebrow credentials-label">Certifications</p><div className="chips">{['Google UX Design Professional Certificate','Jira Scrum Project Creation','Business Analysis Foundations'].map(s=><span key={s}>{s}</span>)}</div></section><section id="contact" className="contact info-section"><p className="eyebrow">03 / Contact</p><h2>Let’s create something <em>meaningful.</em></h2><p>Have a project, an opportunity or just want to connect? I’d love to hear from you.</p><a className="primary" href={`mailto:${profile.email}`}>Get in touch ↗</a><div className="socials"><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a><a href={profile.behance} target="_blank" rel="noreferrer">Behance ↗</a></div></section><footer><span>© {new Date().getFullYear()} {profile.name}</span><a href="#home">Back to top ↑</a></footer></div>{detail && <DetailDialog item={detail} onClose={()=>setDetail(null)}/>}</>
}


function CaseStudyPage() {
  const { projectId } = useParams()
  const location = useLocation()
  const navigate = useNavigate()
  const project = projects.find(p => p.id === projectId)
  const category = project?.category || 'ux'
  const backUrl = `/?work=${category}#work`
  function goBack(event) {
    if (!location.state?.from || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    navigate(-1)
  }
  useEffect(() => {
    document.title = project ? `${project.title} | ${profile.name}` : `Project not found | ${profile.name}`
    return () => { document.title = `${profile.name} | Portfolio` }
 }, [project]);

if (project?.id === 'digitized-credit') {
    return (
        <div className="case-page cc-route">

            <PortfolioHeader
                casePage
                backUrl={backUrl}
            />

            <main>
                <div className="wrap cc-back-wrap">
                    <Link
                        className="case-back"
                        to={backUrl}
                        onClick={goBack}
                    >
                        ← Back to my work
                    </Link>
                </div>

                <CreditCaseStudy
                    prototypeUrl={project.prototypeUrl}
                />

                <div className="wrap cc-back-wrap">
                    <Link
                        className="case-back"
                        to={backUrl}
                        onClick={goBack}
                    >
                        ← Back to my work
                    </Link>
                </div>
            </main>

            <footer className="wrap">
                <span>
                    © {new Date().getFullYear()} {profile.name}
                </span>
                <Link to="/">Home ↑</Link>
            </footer>

        </div>
    )
}
  return <div className="case-page">
    <PortfolioHeader casePage backUrl={backUrl}/>
    <main>
      <div className="case-hero top-wash"><div className="wrap case-heading">
        <Link className="case-back" to={backUrl} onClick={goBack}>← Back to my work</Link>
        <p className="eyebrow">{category === 'business' ? 'Business analysis' : 'UX case study'}</p>
        <h1>{project?.title || 'Project not found'}</h1>
        {project && <p className="case-description">{project.description}</p>}
      </div></div>
      {project && <article className="wrap case-article">
        <Cover project={project}/>
        {(project.role || project.duration || project.tools) && <dl className="case-meta">
          {[[ 'My role', project.role ], [ 'Duration', project.duration ], [ 'Tools', project.tools ]].filter(([,value]) => value).map(([label,value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
        </dl>}
        {project.metric && <p className="metric"><strong>{project.metric}</strong> {project.metricLabel}</p>}
        <div className="case-body">
          {project.sections?.map((section,i) => <section className="case-section" key={i}><h2>{section.heading}</h2><p>{section.text}</p>{section.image && <img className="detail-image" src={asset(section.image)} alt={section.heading}/>}</section>)}
          <div className="detail-actions">
            {project.prototypeUrl && <a className="primary" href={asset(project.prototypeUrl)} target="_blank" rel="noreferrer">Launch working prototype ↗</a>}
            {project.pdf && <a className="primary" href={asset(project.pdf)} target="_blank" rel="noreferrer">Open PDF ↗</a>}
          </div>
          {!project.sections?.length && !project.prototypeUrl && !project.pdf && <p className="pending">Full project documentation is coming soon.</p>}
          <Link className="case-back" to={backUrl} onClick={goBack}>← Back to my work</Link>
        </div>
      </article>}
    </main>
    <footer className="wrap"><span>© {new Date().getFullYear()} {profile.name}</span><Link to="/">Home ↑</Link></footer>
  </div>
}

// Only change scroll when moving between pages, not when switching portfolio tabs.
function PageScroll() {
  const location = useLocation()
  const navigationType = useNavigationType()
  const previous = useRef(null)
  const positions = useRef(new Map())
  useEffect(() => {
    const old = previous.current
    if (old && old.pathname === location.pathname && (!location.hash || old.hash === location.hash)) {
      previous.current = location
      return
    }
    previous.current = location
    {
      if (navigationType === 'POP' && positions.current.has(location.key)) {
        window.scrollTo({ top: positions.current.get(location.key), behavior: 'instant' })
      } else if (location.hash) {
        document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant', block: 'start' })
      } else {
        window.scrollTo({ top: 0, behavior: 'instant' })
      }
    }
  }, [location, navigationType])
  useEffect(() => {
    const previousRestoration = window.history.scrollRestoration
    window.history.scrollRestoration = 'manual'
    const save = () => { if (previous.current) positions.current.set(previous.current.key, window.scrollY) }
    window.addEventListener('scroll', save, { passive: true })
    return () => { window.removeEventListener('scroll', save); window.history.scrollRestoration = previousRestoration }
  }, [])
  return null
}

export default function App() {
    const location = useLocation();

    return (
        <>
            <PageScroll />

            <div
                key={location.pathname}
                className="page-transition"
            >
                <Routes>
                    <Route path="/" element={<HomePage />} />

                    <Route
                        path="/case-study/:projectId"
                        element={<CaseStudyPage />}
                    />

                    <Route
                        path="*"
                        element={<CaseStudyPage />}
                    />
                </Routes>
            </div>
        </>
    );
}