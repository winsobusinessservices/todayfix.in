function SectionTitle({ eyebrow, title, children, align = 'left' }) {
  const centered = align === 'center'

  return (
    <div className={centered ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      {eyebrow ? (
        <p className="mb-3 text-sm font-semibold uppercase text-primary">{eyebrow}</p>
      ) : null}
      <h2 className="text-3xl font-semibold text-ink md:text-4xl">{title}</h2>
      {children ? <p className="mt-4 text-base leading-7 text-muted">{children}</p> : null}
    </div>
  )
}

export default SectionTitle
