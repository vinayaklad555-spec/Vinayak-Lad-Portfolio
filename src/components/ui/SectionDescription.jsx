function SectionDescription({ children, className = '' }) {
  return <p className={`section-description ${className}`.trim()}>{children}</p>
}

export default SectionDescription
