import { ReactNode } from 'react';

interface ScrollSectionProps {
  children: ReactNode;
  className?: string;
  style?: React.CSSProperties;
  fullHeight?: boolean;
}

export function ScrollSection({ 
  children, 
  className = '', 
  style,
  fullHeight = true 
}: ScrollSectionProps) {
  return (
    <section 
      className={`w-full ${fullHeight ? 'min-h-screen' : ''} ${className}`}
      style={style}
    >
      {children}
    </section>
  );
}
