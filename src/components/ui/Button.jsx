import { Link } from 'react-router-dom'

export default function Button({
  to,
  href,
  onClick,
  type = 'button',
  variant = 'primary',
  className = '',
  children,
  ...rest
}) {
  const classes = `${variant === 'primary' ? 'btn-primary' : 'btn-outline'} ${className}`

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {children}
      </Link>
    )
  }

  if (href) {
    return (
      <a href={href} className={classes} {...rest}>
        {children}
      </a>
    )
  }

  return (
    <button type={type} onClick={onClick} className={classes} {...rest}>
      {children}
    </button>
  )
}
