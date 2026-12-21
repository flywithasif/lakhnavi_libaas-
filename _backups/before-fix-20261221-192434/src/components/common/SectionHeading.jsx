export default function SectionHeading({ eyebrow, title, description, centered = true }) {
  return (
    <div className={`${centered ? "text-center" : "text-left"} mx-auto max-w-2xl`}>
      {eyebrow && (
        <p className="mb-4 text-[10px] tracking-[0.3em] text-brand-gold">
          {eyebrow}
        </p>
      )}
      <h2 className="font-display text-4xl leading-tight text-brand-dark sm:text-5xl md:text-6xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-sm leading-7 text-brand-muted">{description}</p>
      )}
    </div>
  )
}
