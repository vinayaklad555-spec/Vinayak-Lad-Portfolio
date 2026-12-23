function SectionHeading({ eyebrow, title, id, as: Heading = 'h2' }) {
  return (
    <>
      {eyebrow && <p className="section-kicker">{eyebrow}</p>}
      <Heading className="section-title" id={id}>{title}</Heading>
    </>
  )
}

export default SectionHeading
