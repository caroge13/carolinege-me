import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ArrowRight, ArrowUpRight, BookOpen,
  BriefcaseBusiness, ChevronDown, ChevronRight, ExternalLink, FileText,
  Folder, Mail, MapPin, Monitor,
} from 'lucide-react';
import { featuredProjects, futureIdeas, workItems, questItems, contactLinks, type FeaturedProject, type ProjectStatus as ProjectStatusType } from '@/data/desktopContent';
import { getProjectById } from '@/data/projects';

// Every window is self-navigating. Only destinations with real pages appear as breadcrumbs.
const folderLinks = [
  { label: 'desktop', to: '/', icon: Monitor },
  { label: 'projects', to: '/projects', icon: Folder },
  { label: 'work', to: '/work', icon: BriefcaseBusiness },
  { label: 'side quests', to: '/side-quests', icon: BookOpen },
  { label: 'contact', to: '/contact', icon: Mail },
  { label: 'résumé', to: '/resume', icon: FileText },
];

const folderRoutes: Record<string, string> = {
  projects: '/projects', work: '/work', 'side-quests': '/side-quests',
  contact: '/contact', documents: '/resume',
};

function WindowFolderMenu({ pathname }: { pathname: string }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onPointerDown = (event: PointerEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) setOpen(false);
    };
    const onEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onEscape);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onEscape);
    };
  }, []);
  return <div className="window-folder-menu" ref={ref}>
    <button type="button" className="window-folders-trigger" aria-label="Browse folders" aria-expanded={open} onClick={() => setOpen(value => !value)}>
      <Folder size={15} aria-hidden="true" strokeWidth={1.8}/><span>folders</span><ChevronDown size={13} aria-hidden="true"/>
    </button>
    {open && <nav className="window-folder-list" aria-label="Jump to folder">
      {folderLinks.map(({ label, to, icon: Icon }) => {
        const current = to === '/projects' ? pathname === '/projects' || pathname.startsWith('/project/') || pathname.startsWith('/projects/') : pathname === to;
        return <Link key={to} to={to} className={`window-folder-option ${current ? 'is-current' : ''}`} aria-current={current ? 'page' : undefined} onClick={() => setOpen(false)}>
          <Icon size={16} strokeWidth={1.7} aria-hidden="true"/><span>{label}</span>
        </Link>;
      })}
    </nav>}
  </div>;
}

function WindowChrome({ title, path, pathTo, note }: {title: string; path?: string; pathTo?: string; note?: string}) {
  const { pathname } = useLocation();
  const folderHref = folderRoutes[title];
  const displayTitle = title === 'side-quests' ? 'side quests' : title === 'documents' ? 'résumé' : title;
  const isFolderActive = folderHref === pathname;
  return <div className="window-chrome">
    <div aria-hidden="true" className="traffic-lights"><i/><i/><i/></div>
    <nav className="window-address" aria-label="Window path">
      <Link to="/" className="window-crumb window-desktop-crumb" aria-label="Desktop"><Monitor size={14} strokeWidth={1.8}/><span>desktop</span></Link>
      <span className="window-slash" aria-hidden="true">/</span>
      {folderHref ? <Link className={`window-crumb ${isFolderActive && !path ? 'is-current' : ''}`} to={folderHref} aria-current={isFolderActive && !path ? 'page' : undefined}>{displayTitle}</Link>
        : <span className="window-crumb is-current">{displayTitle}</span>}
      {path && pathTo && <><span className="window-slash" aria-hidden="true">/</span><Link to={pathTo} className={`window-crumb window-leaf ${pathname === pathTo ? 'is-current' : ''}`} aria-current={pathname === pathTo ? 'page' : undefined}>{path}</Link></>}
    </nav>
    {note && <span className="window-note">{note}</span>}
    <WindowFolderMenu pathname={pathname}/>
  </div>;
}

export function WindowPanel({ title, path, pathTo, note, children, className = '', as = 'section' }: {
  title: string; path?: string; pathTo?: string; note?: string; children: ReactNode; className?: string; as?: 'section' | 'div' | 'article';
}) {
  const Tag = as;
  return <Tag className={`app-window ${className}`}>
    <WindowChrome title={title} path={path} pathTo={pathTo} note={note}/>
    {children}
  </Tag>;
}

function FolderArt({ type }: { type: 'projects' | 'work' | 'quests' | 'contact' }) {
  const glyph = { projects: <span>✳</span>, work: <BriefcaseBusiness/>, quests: <BookOpen/>, contact: <Mail/> }[type];
  return <span className="folder-art" aria-hidden="true"><span className="folder-tab"/><span className="folder-face">{glyph}</span></span>;
}

export function DesktopFolder({ to, label, type, sub }: { to: string; label: string; type: 'projects' | 'work' | 'quests' | 'contact'; sub?: string }) {
  return <Link className="desktop-folder" to={to} aria-label={`Open ${label}`}>
    <FolderArt type={type}/><span className="desktop-folder-label">{label}</span>{sub && <small>{sub}</small>}
  </Link>;
}

export function SiteFrame({ children }: { children: ReactNode }) {
  const location = useLocation();
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }); }, [location.pathname]);
  return <div className="desktop-site">
    <a className="skip-link" href="#main">Skip to content</a>
    <main id="main" className="desktop-main">{children}</main>
  </div>;
}


function PreviewPlaceholder({ kind }: {kind:'map-placeholder'|'blueprint-placeholder'}) {
  if(kind === 'map-placeholder') return <div className="placeholder-screen map-screen" role="img" aria-label="Illustrative map placeholder for Campus Capsule">
    <div className="map-street s1"/><div className="map-street s2"/><div className="map-street s3"/><div className="map-street s4"/><div className="map-street s5"/>
    <div className="map-water"/><span className="map-label m1">UC HILL</span><span className="map-label m2">WELDON</span><span className="map-label m3">THAMES</span><span className="map-label m4">UCC</span>
    <MapPin className="map-pin pin-a" size={30} fill="#d17a5b" color="#fff"/><MapPin className="map-pin pin-b" size={24} fill="#d3a959" color="#fff"/><MapPin className="map-pin pin-c" size={26} fill="#729e9e" color="#fff"/>
    <span className="sample-image-label">preview artwork · screenshot to come</span>
  </div>;
  return <div className="placeholder-screen blueprint-screen" role="img" aria-label="Illustrative blueprint placeholder for Million Ways">
    <div className="blueprint-orbit"><svg viewBox="0 0 300 280" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M150 30 248 88v113l-98 55-98-55V88L150 30Z" stroke="#b4cfba" strokeWidth="2.5"/><path d="m52 88 98 57 98-57M150 145v111M101 59l98 58v112M199 59l-98 58v112M52 201l98-56 98 56" stroke="#9bc4a5" strokeWidth="1.4"/><path d="m150 30 0 115m-98 56 147-84" stroke="#ead9ad" strokeWidth="1.5" strokeDasharray="5 6"/></svg></div>
    <span className="blueprint-caption">million ways / interactive model</span><span className="sample-image-label">preview artwork · screenshot to come</span>
  </div>;
}

function PreviewScreen({
  project,
  device,
}: {
  project: FeaturedProject;
  device: 'desktop' | 'mobile';
}) {
  if (project.preview !== 'image') {
    return <PreviewPlaceholder kind={project.preview} />;
  }

  const imageSrc =
    device === 'mobile'
      ? (project.mobileImage || project.image)
      : project.image;

  return (
    <div className={`actual-preview actual-preview-${project.id}`}>
      <img
        src={imageSrc}
        alt={`${project.title} ${device} preview`}
        loading="lazy"
      />
    </div>
  );
}

export function DeviceShowcase({ project, compact = false }: {project:FeaturedProject;compact?:boolean}) {
  return <div className={`devices-stage devices-${project.id} ${compact?'devices-compact':''}`}>

    <div className="laptop-device"><div className="laptop-lid"><div className="laptop-camera"/><div className="laptop-display"><PreviewScreen project={project} device="desktop" /></div></div><div className="laptop-base"/></div>
    {!compact && <div className="phone-device"><div className="phone-notch"/><div className="phone-display"><PreviewScreen project={project} device="mobile" /></div></div>}

  </div>;
}

function ProjectStatus({ status }: { status: ProjectStatusType }) {
  return <span className={`project-status ${status === 'Complete' ? 'is-complete' : 'is-progress'}`}>
    <span className="project-status-dot" aria-hidden="true" />{status}
  </span>;
}

export function ProjectBrowser({ large = false }: {large?:boolean}) {
  const [selectedId, setSelectedId] = useState('kind-lines');
  const selected = featuredProjects.find(p=>p.id===selectedId) ?? featuredProjects[0];
  return <WindowPanel title="projects" path={selected.id} pathTo={`/project/${selected.id}`} className={`project-browser ${large?'project-browser-large':''}`}>
    <div className="project-browser-body">
      <div className="project-switcher" role="group" aria-label="Browse projects">
        <div className="project-switch-list">
        {featuredProjects.map(project=><button type="button" aria-pressed={project.id===selectedId} onClick={()=>setSelectedId(project.id)} key={project.id} className={`project-switch ${project.id===selectedId?'selected':''}`}>
          <span className="project-switch-icon"><Folder size={20} fill={project.id===selectedId?'#e0b963':'#eddfb8'} strokeWidth={1.4}/></span>
          <span className="switch-title"><b>{project.title}</b><small>{project.category}</small><ProjectStatus status={project.status}/></span><ChevronRight size={15} className="switch-arrow"/>
        </button>)}
        </div>
        <Link className="project-ideas-folder" to="/projects/ideas" aria-label="Open ideas folder">
          <Folder size={20} strokeWidth={1.5} fill="#eddfb8" aria-hidden="true" />
          <span>ideas/</span>
          <ChevronRight className="ideas-folder-chevron" size={15} aria-hidden="true" />
        </Link>
      </div>
      <div className="project-browser-focus" key={selected.id}>
        <DeviceShowcase project={selected}/>
        <div className="focus-copy"><div className="focus-category"><span>{selected.category}</span><ProjectStatus status={selected.status}/></div>
          <h2>{selected.title}<span className="heading-dot">.</span></h2>
          <p className="focus-headline">{selected.headline}</p>
          <dl className="decision-list">
            <div><dt>Shipped</dt><dd>{selected.shipped}</dd></div>
            <div><dt>Constraint</dt><dd>{selected.constraint}</dd></div>
            <div><dt>Decision</dt><dd>{selected.decision}</dd></div>
            <div><dt>Result</dt><dd>{selected.result}</dd></div>
          </dl>
          <div className="focus-actions"><Link className="primary-action" to={`/project/${selected.id}`}>open case study <ArrowUpRight size={17}/></Link>{selected.live && <a className="text-action" href={selected.live} target="_blank" rel="noopener noreferrer">visit live site <ExternalLink size={15}/></a>}</div>
        </div>
      </div>
    </div>
  </WindowPanel>;
}

export function WorkTable({ limited = false }: {limited?:boolean}) {
  return <div className="work-table">{(limited ? workItems.slice(0,3) : workItems).map(item=><div className="work-row" key={item.id}>
    <div className="work-avatar"><img src={item.logo} alt="" loading="lazy"/></div>
    <div className="work-org"><strong>{item.company}</strong><span>{item.role}</span></div>
    <p className="work-description">{item.text}</p><time className="work-time">{item.period}</time>
  </div>)}</div>;
}

export function QuestStrip({ limited = false }: {limited?:boolean}) {
  return <div className="quest-strip">{(limited ? questItems.slice(0,3) : questItems).map(q=><article key={q.name} className="quest-mini"><div className="quest-mini-image"><img src={q.image} alt={q.alt} loading="lazy"/></div><h3>{q.name}</h3><p>{q.role}</p></article>)}</div>;
}

export function ExternalContactLinks() {return <div className="contact-links">{contactLinks.map(item=><a key={item.label} className="contact-link" href={item.href} target={item.external?'_blank':undefined} rel={item.external?'noopener noreferrer':undefined}><span>{item.label}</span><ArrowUpRight size={18}/></a>)}<Link className="contact-link" to="/resume"><span>Resume</span><ArrowUpRight size={18}/></Link></div>}

export function HomePage() {
  return <SiteFrame>
    <section className="desktop-hero" aria-label="Introduction and desktop folders">
      <div className="about-window app-window">
        <div className="window-chrome"><div aria-hidden="true" className="traffic-lights"><i/><i/><i/></div><span className="window-address"><FileText size={14}/> about-me.txt</span></div>
        <div className="about-content">
          <h1>hi, i'm <em>caroline.</em></h1>
          <p>i build products, bring people together, and collect side quests along the way.</p>
          <p className="about-footnote">CS + business at Western. I like connecting dots, and the people around them.</p>
        </div>
      </div>
      <div className="hero-right">
        <div className="desktop-folder-grid">
          <DesktopFolder to="/projects" label="projects" type="projects"/>
          <DesktopFolder to="/work" label="work" type="work"/>
          <DesktopFolder to="/side-quests" label="side quests" type="quests"/>
          <DesktopFolder to="/contact" label="contact" type="contact"/>
        </div>
        <figure className="desktop-polaroid"><img src="/aboutme_headshot.jpg" alt="Caroline smiling outdoors"/><figcaption className="desktop-photo-label">me.jpg</figcaption></figure>
      </div>
    </section>
    <ProjectBrowser/>
    <div className="below-desktop-grid">
      <WindowPanel title="work" className="home-work">
        <div className="window-section-head"><h2>selected work</h2><Link to="/work" aria-label="View all work experience">view all <ArrowUpRight size={16}/></Link></div>
        <WorkTable limited/>
      </WindowPanel>
      <WindowPanel title="side-quests" className="home-quests">
        <div className="window-section-head"><h2>side quests</h2><Link to="/side-quests" aria-label="View all side quests">view all <ArrowUpRight size={16}/></Link></div>
        <QuestStrip limited/>
      </WindowPanel>
    </div>
  </SiteFrame>;
}

export function ProjectsPage() {
  return <SiteFrame>
    <ProjectBrowser large/>
  </SiteFrame>;
}


export function IdeasPage() {
  return <SiteFrame>
    <WindowPanel title="projects" path="ideas" pathTo="/projects/ideas" className="ideas-window">
      <div className="ideas-file-list" aria-label="Future project ideas">
        {futureIdeas.map(idea => <div className="ideas-file" key={idea.id}>
          <FileText size={22} strokeWidth={1.5} aria-hidden="true"/>
          <div className="ideas-file-text">
            <h2>{idea.name}</h2>
            <p>{idea.description}</p>
          </div>
        </div>)}
      </div>
    </WindowPanel>
  </SiteFrame>;
}

export function WorkPage() {return <SiteFrame><WindowPanel title="work" className="full-content-window"><div className="full-intro"><h2>Building things that work for people.</h2><p>Across product design, experimentation, consulting, analytics, and operations.</p></div><WorkTable/><div className="work-postscript"><Link to="/resume" className="underlined-action">view résumé <ArrowUpRight size={16}/></Link></div></WindowPanel></SiteFrame>}

export function SideQuestsPage() {return <SiteFrame><WindowPanel title="side-quests" className="full-content-window sidequest-content"><div className="quest-editorial"><div><h2>Communities, speeches, and new hobbies.</h2></div><p>Hackathons, student teams, and the occasional project that starts with “what if?”</p></div><div className="quest-gallery">{questItems.map((q,i)=><article className={`quest-gallery-item quest-gallery-item-${i+1}`} key={q.name}><div className="quest-photo"><img src={q.image} alt={q.alt} loading="lazy"/></div><div className="quest-caption"><span>{String(i+1).padStart(2,'0')} / {q.role}</span><h3>{q.name}</h3><p>{q.text}</p>{q.url && <a href={q.url} target="_blank" rel="noopener noreferrer">{q.urlLabel} <ArrowUpRight size={14}/></a>}</div></article>)}</div><div className="quest-postscript"><p>Plus some casual event hosting for my friends, and other hobbies like crafting, guitar, and writing ~</p></div></WindowPanel></SiteFrame>}

export function ContactPage() {return <SiteFrame><WindowPanel title="contact" className="full-content-window contact-window"><div className="contact-portrait"><img src="/contact-portrait-optimized.webp" alt="Caroline by the water at sunset"/></div><div className="contact-intro"><h2>Let's connect!</h2><p>Product ideas, opportunities, or just saying hello.</p><ExternalContactLinks/></div></WindowPanel></SiteFrame>}

function ProjectLinks({id}:{id:string}) {const p = getProjectById(id); const links = p ? [
  {href:p.websiteLink, label:'Live site'}, {href:p.githubLink, label:'GitHub'}, {href:p.figmaLink, label:'Figma'}, {href:p.deckLink, label:'Presentation'}, {href:p.docLink, label:'PRD'},
].filter((l):l is {href:string,label:string}=>Boolean(l.href)) : [];
  return links.length?<div className="case-links">{links.map(l=><a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer">{l.label}<ArrowUpRight size={15}/></a>)}</div>:null;
}

export function ProjectDetailPage() {
  const location = useLocation(); const id=location.pathname.split('/')[2]||'';
  const featured=featuredProjects.find(p=>p.id===id);
  const legacy=getProjectById(id);
  if(!featured||!legacy) return <SiteFrame><div className="not-found"><h1>Couldn't find that project.</h1><Link to="/projects">Back to projects <ArrowRight size={16}/></Link></div></SiteFrame>;
  const process=Object.entries(legacy.projectContent??{});
  return <SiteFrame><WindowPanel title="projects" path={featured.title} pathTo={`/project/${id}`} className="case-page-window"><div className="case-top"><span className="eyebrow">{featured.category}</span><ProjectStatus status={featured.status}/></div><div className="case-heading"><h1>{featured.headline}</h1><p>{featured.intro}</p><ProjectLinks id={id}/></div><div className="case-visual-surface case-visual-window"><DeviceShowcase project={featured}/></div><div className="case-study-grid"><aside className="case-aside"><h2>{featured.title}</h2><p>{featured.category}</p></aside><div className="case-study-body"><section className="case-section"><div className="case-section-kicker">01 / THE PROBLEM</div><h2>What needed to change?</h2><p>{featured.constraint}</p></section><section className="case-section"><div className="case-section-kicker">02 / THE CHOICES</div><h2>The decision, not just the deliverable.</h2><dl className="case-decisions"><div><dt>Shipped</dt><dd>{featured.shipped}</dd></div><div><dt>Decision</dt><dd>{featured.decision}</dd></div><div><dt>Result</dt><dd>{featured.result}</dd></div></dl></section><section className="case-section"><div className="case-section-kicker">03 / THE PROCESS</div><h2>Notes from the build.</h2>{process.length ? process.map(([heading, content])=><div className="legacy-process" key={heading}><h3>{heading.replace(/\b\w/g, c=>c.toUpperCase())}</h3>{typeof content==='string' ? <p>{content}</p> : <p>Open the source presentation or linked documentation for the complete material.</p>}</div>):<p>More detailed process notes coming soon.</p>}{/* TODO(PORTFOLIO-COPY): Add research evidence, real final screenshots and any verified launch metrics for this project. Keep measurable claims sourced. */}</section></div></div><div className="case-end"><Link className="underlined-action" to="/projects">all projects <ArrowRight size={17}/></Link></div></WindowPanel></SiteFrame>;
}

export function ResumePage(){return <SiteFrame><WindowPanel title="documents" className="resume-window" ><div className="resume-controls"><span>Resume preview</span><a className="primary-action" href="/CarolineGe_Resume.pdf" download="CarolineGe_Resume.pdf">download PDF <ArrowUpRight size={16}/></a></div><iframe title="Caroline Ge resume" src="/CarolineGe_Resume.pdf#toolbar=0"/></WindowPanel></SiteFrame>}

export function LegacyDocumentFrame({ children }: { children: ReactNode }) {
  const location = useLocation();
  const id = location.pathname.split('/')[2] || '';
  return <SiteFrame><WindowPanel title="projects" path={id} pathTo={`/project/${id}`} className="legacy-document-window">{children}</WindowPanel></SiteFrame>;
}
