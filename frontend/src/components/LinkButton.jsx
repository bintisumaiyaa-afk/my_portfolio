// link না থাকলে (null/'') button disabled দেখায়, তাই কখনো broken link হয় না
export default function LinkButton({ href, children, variant = 'ghost', icon: Icon, download = false, small = false, className = '' }) {
  const cls = `btn btn-${variant} ${small ? 'btn-sm' : ''} ${className}`
  const content = (
    <>
      {Icon && <Icon width={16} height={16} />}
      {children}
    </>
  )

  if (!href) {
    return (
      <span className={`${cls} btn-disabled`} role="link" aria-disabled="true" title="This link will be added soon">
        {content}
      </span>
    )
  }

  const external = /^https?:/.test(href)
  return (
    <a
      href={href}
      className={cls}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...(download ? { download: true } : {})}
    >
      {content}
    </a>
  )
}