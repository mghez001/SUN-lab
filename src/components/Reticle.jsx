/**
 * Corner-bracket frame, borrowed from the calibration targets used to
 * register DIC cameras. Reused as the app's one recurring signature
 * motif — on the login viewfinder and the "next step" callout —
 * everywhere else stays quiet on purpose.
 */
export default function Reticle({ as: Tag = 'div', className = '', tone = 'maroon', children, ...rest }) {
  const toneColor = tone === 'gold' ? 'border-gold/80' : 'border-maroon/35'

  return (
    <Tag className={`relative ${className}`} {...rest}>
      <span className={`pointer-events-none absolute -top-px -left-px h-3.5 w-3.5 rounded-tl-sm border-t border-l ${toneColor}`} />
      <span className={`pointer-events-none absolute -top-px -right-px h-3.5 w-3.5 rounded-tr-sm border-t border-r ${toneColor}`} />
      <span className={`pointer-events-none absolute -bottom-px -left-px h-3.5 w-3.5 rounded-bl-sm border-b border-l ${toneColor}`} />
      <span className={`pointer-events-none absolute -bottom-px -right-px h-3.5 w-3.5 rounded-br-sm border-b border-r ${toneColor}`} />
      {children}
    </Tag>
  )
}