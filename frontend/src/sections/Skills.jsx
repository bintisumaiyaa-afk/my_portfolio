import SectionTitle from '../components/SectionTitle'
import { Code, Monitor, Server } from '../components/Icons'

// প্রতিটি skill-এর নিজস্ব রঙ। নতুন skill যোগ করলে এখানেও একটা রঙ দাও (না দিলে ধূসর হবে)
const colors = {
  HTML: '#e44d26',
  CSS: '#2965f1',
  JavaScript: '#f0b429',
  React: '#0ea5e9',
  'Tailwind CSS': '#14b8a6',
  'Node.js': '#3c873a',
  'Express.js': '#64748b',
  MongoDB: '#10a14a',
  MySQL: '#0b6fa4',
  Java: '#e76f00',
  Git: '#f05032',
  GitHub: '#6e5494',
  'VS Code': '#2563eb',
  Python: '#3776ab',
  SQL: '#eab308',
  'C++': '#00599c',
  Wireshark: '#1679a7',
  'Snort (IDS)': '#c53030',
  'Cisco Packet Tracer': '#1ba0d7',
  Nmap: '#4d8c57',
  'Vulnerability Scanning': '#7c3aed',
  'Linux (Ubuntu)': '#e95420',
  'Basic Bash': '#4eaa25',
  Windows: '#0078d4',
}

const trainDuration = '40s'

const groups = [
  {
    category: 'Frontend',
    icon: Monitor,
    items: ['HTML', 'CSS', 'JavaScript', 'React', 'Tailwind CSS'],
  },
  {
    category: 'Backend & Database',
    icon: Server,
    items: ['Node.js', 'Express.js', 'MongoDB', 'MySQL'],
  },
  {
    category: 'Programming & Tools',
    icon: Code,
    items: ['Java', 'Git', 'GitHub', 'VS Code'],
  },
  {
    category: 'Programming & Automation',
    icon: Code,
    items: ['Python', 'SQL', 'C++'],
  },
  {
    category: 'Security & Network Tools',
    icon: Server,
    items: ['Wireshark', 'Snort (IDS)', 'Cisco Packet Tracer', 'Nmap', 'Vulnerability Scanning'],
  },
  {
    category: 'Operating Systems',
    icon: Server,
    items: ['Linux (Ubuntu)', 'Basic Bash', 'Windows'],
  },
]

function Train({ category, icon: Icon, items }) {
  const renderBadges = (duplicate = false) => (
    <div className="train-set" data-dup={duplicate ? '' : undefined}>
      {items.map((name, i) => (
        <span
          key={`${name}-${i}`}
          className="train-car"
          style={{ '--c': colors[name] || '#64748b' }}
        >
          <span className="train-dot" />
          {name}
        </span>
      ))}
    </div>
  )

  return (
    <div className="container-x skill-row">
      <div className="skill-row-heading">
        <span className="skill-row-icon" aria-hidden="true"><Icon width={20} height={20} /></span>
        <p className="skill-row-label">{category}</p>
      </div>
      <div className="skill-row-marquee train-wrap" aria-hidden="true">
        <div className="train" style={{ '--dur': trainDuration }}>
          {renderBadges()}
          {renderBadges(true)}
        </div>
      </div>
    </div>
  )
}

export default function Skills() {
  return (
    <>
      <section id="skills" className="bg-subtle py-24">
        <div className="container-x">
          <SectionTitle eyebrow="Skills" title="Tools I work with" subtitle="Technical tools, programming, and operating systems." />
          <div className="skills-rail" aria-hidden="true">
            <span className="skills-rail-line" />
            <span className="skills-rail-line" />
            <span className="skills-rail-dot" />
          </div>
        </div>

        <div className="skill-rows space-y-8">
          {groups.map((group) => (
            <Train key={group.category} {...group} />
          ))}
        </div>

        <ul className="sr-only">
          {groups.map((group) => (
            <li key={group.category}>
              {group.category}: {group.items.join(', ')}
            </li>
          ))}
        </ul>
      </section>

      <section id="languages" className="py-24">
        <div className="container-x">
          <SectionTitle eyebrow="Languages" title="Language skills" subtitle="Languages and proficiency levels." />
          <dl className="grid gap-4 md:grid-cols-3">
            <div className="card p-6">
              <dt className="text-xs font-semibold uppercase tracking-[0.15em] text-muted">Bengali</dt>
              <dd className="mt-2 text-lg font-semibold text-ink">Native</dd>
            </div>
            <div className="card p-6">
              <dt className="text-xs font-semibold uppercase tracking-[0.15em] text-muted">English</dt>
              <dd className="mt-2 text-lg font-semibold text-ink">C1 listening, reading, and writing; B2 speaking</dd>
            </div>
            <div className="card p-6">
              <dt className="text-xs font-semibold uppercase tracking-[0.15em] text-muted">Hindi</dt>
              <dd className="mt-2 text-lg font-semibold text-ink">B2 listening and speaking</dd>
            </div>
          </dl>
        </div>
      </section>
    </>
  )
}