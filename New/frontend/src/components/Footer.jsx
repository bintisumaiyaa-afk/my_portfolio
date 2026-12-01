import { site, socials } from '../data/site'
import { ArrowUp } from './Icons'

export default function Footer() {
  return (
    <footer className="site-footer border-t border-line">
      <div className="container-x flex flex-col items-center justify-between gap-6 py-10 sm:flex-row">
        <div className="text-center sm:text-left">
          <p className="text-lg font-semibold tracking-tight text-ink">{site.name}</p>
          <p className="mt-1 text-sm text-muted">© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
        </div>

        <div className="flex items-center gap-2">
          {socials.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              className="icon-btn"
              aria-label={label}
              {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            >
              <Icon />
            </a>
          ))}
          <a href="#top" className="btn btn-ghost btn-sm ml-2">
            <ArrowUp width={16} height={16} /> Back to top
          </a>
        </div>
      </div>
    </footer>
  )
}