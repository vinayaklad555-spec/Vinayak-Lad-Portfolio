import './Container.css'

function Container({ as: Element = 'div', className = '', children, ...props }) {
  const classes = ['container', className].filter(Boolean).join(' ')

  return (
    <Element className={classes} {...props}>
      {children}
    </Element>
  )
}

export default Container
