import { useScrollReveal } from '../hooks/useMotion';

export default function Reveal({
  children,
  delay = 0,
  className = '',
  as: Component = 'div',
}) {
  const { ref, visible } = useScrollReveal();

  return (
    <Component
      ref={ref}
      style={{ transitionDelay: visible ? `${delay}ms` : '0ms' }}
      className={`reveal ${visible ? 'is-visible' : ''} ${className}`}
    >
      {children}
    </Component>
  );
}