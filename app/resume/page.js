import Navigation from '../navigation';

export const metadata = { title: 'Resume — Aditya Kulkarni', description: 'Experience, skills and education of Aditya Kulkarni, Senior Product Designer.' };

const roles = [
  {
    role: 'Fractional Founding Designer', company: 'Orintis', date: 'Ongoing',
    bullets: [
      'Designed a coherent product that got selected for the Avant Now grant securing 100k funding for the founders.',
      'Owned the 0→1 product experience for the platform, working directly with the founder to turn early wireframes and product ideas into a cohesive desktop and mobile experience.',
      'Designed the product’s navigation, onboarding and core workflows for journaling, goal setting and the social circle, building on the existing product direction.',
    ],
  },
  {
    role: 'Senior Product Designer', company: 'Accenture Song Design', date: 'July 22 - Present',
    projects: [
      { name: 'Loryn AI - Enterprise AI assistane', bullets: [
        'Design owner for the IT-services domain of an AI assistant replacing the client’s employee service desk, scoped against a business case of 407K analysed tickets, and intake-survey research across employee groups.',
        'Designed the human-in-the-loop user flows i.e. approval, escalation and judgment stay visible and reversible, which is now the pattern other teams build on for automated actions.',
        'Grew adoption to 6.7K monthly active users by July 2026 (+20.6% MoM) and 11.1K unique users across five regions (Amplitude).',
        'Built the design system from scratch i.e. tokens, components, interaction patterns, used by three feature teams, and now extending it into code (React/Shadcn, Storybook).',
      ] },
      { name: 'Deutsche Wealth Online - Wealth management platform', bullets: [
        'Designed MVP wealth dashboard introducing progressive disclosure architecture, reducing portfolio understanding time from 10s to 3s, validated with 27 real customers in UAT before handover.',
        'Partnered with PO on discovery via user interviews (7) and ticket analysis, helping us decide the root cause of the problem.',
        'Conducted usability tests to validate information hierarchy and interaction patterns, and achieved a 90% completion rate on critical workflows without needing support, reducing reliance on tickets, RM emails, or external requests.',
      ] },
      { name: 'Audi - myAudi app and Alpha design system', bullets: [
        'Crafted features for myAudi app for connected-car experience within the myAudi ecosystem, including dashboard experiences, vehicle health monitoring, and service interactions.',
        'Contributed to scaling Audi’s global design system through refactoring token architecture, component architecture, accessibility standards, and governance models.',
        'Shipped mobile and web UI kits for Audi’s new Alpha design system in collaboration with engineering and 9 feature teams ensuring design feasibility and delivery quality.',
      ] },
    ],
  },
  {
    role: 'Product Designer', company: 'Code d’Azur (now HyperSolid)', date: 'June 2021 - May 2022',
    projects: [{ name: 'Loryn AI - Enterprise AI assistane', bullets: [
      'Built a modular design system for KLM Holidays with millions of daily users. 17+ reusable, A/B-test-ready components that cut development cycles ~40%, and ran design-system governance.',
      'Collaborated on Philips UI library, and motion design improving development speed ~20% across consumer-facing surfaces.',
    ] }],
  },
];
const skills = [
  ['AI first design', 'Human-in-the-loop & escalation patterns · Trust, Verification & Reversibility · Conversational & Agentic interfaces.'],
  ['Product Design', 'Product strategy · UX research · Service design mapping · Workshop facilitation · Rapid prototyping · Formative usability testing · Design QA'],
  ['Tools & Workflow', 'Figma · AI-led prototyping (Claude Code & Cursor) · HTML · CSS · JavaScript · Tailwind · GitHub · Linear'],
  ['Domains', 'Fintech & regulated finance · Enterprise service desks & internal ops tooling · Data-heavy dashboards · E-commerce · Human-machine interfaces'],
];
function Bullets({items}) { return <ul>{items.map(item => <li key={item}>{item}</li>)}</ul>; }
export default function Resume() {
  return <main className="page resume-page"><Navigation /><article className="resume-content">
    <header className="resume-header"><h1>Aditya Kulkarni</h1><div className="resume-contact"><span>Senior Product Designer</span><a href="mailto:adityakulkarni1894@gmail.com">Email</a><a href="/#work">Portfolio</a><a href="https://www.linkedin.com/in/adityakulkarni181194/" target="_blank" rel="noopener noreferrer">LinkedIn</a><span>Berlin, DE</span></div><p>Product designer with 5+ years of experience crafting digital products and interfaces across enterprise AI, financial services and consumer platforms. I combine interaction and visual design with prototyping, design systems and close collaboration with product managers and engineers.</p></header>
    <section className="resume-section" aria-labelledby="experience-heading"><h2 id="experience-heading">Experience</h2>{roles.map(({role,company,date,bullets,projects}) => <div className="resume-role" key={company}><h3 className="resume-role-heading"><span>{role}</span><span>{company}</span><span>{date}</span></h3>{bullets && <Bullets items={bullets} />}{projects?.map(project => <div className="resume-project" key={project.name}><h4>{project.name}</h4><Bullets items={project.bullets} /></div>)}</div>)}</section>
    <section className="resume-section" aria-labelledby="skills-heading"><h2 id="skills-heading">Skills</h2><ul>{skills.map(([name,description])=><li key={name}><span className="resume-skill-name">{name}:</span> {description}</li>)}</ul></section>
    <section className="resume-section resume-education" aria-labelledby="education-heading"><h2 id="education-heading">Education</h2><div><h3>M.Sc in Strategic design management</h3><ul><li>Politecnico di Milano, Italy</li><li>2019 - 2021</li></ul></div><div><h3>B.Arch in Architecture</h3><ul><li>University of Pune, India</li><li>2012-2017</li></ul></div></section>
  </article></main>;
}
