function SectionHeading({ eyebrow, title, id }) {
  return (
    <>
      {eyebrow && <p className="section-kicker">{eyebrow}</p>}
      <h2 className="section-title" id={id}>{title}</h2>
    </>
  )
}

export default SectionHeading
