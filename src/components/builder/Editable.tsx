import React, { useRef, useEffect } from 'react';

interface EditableProps {
  text: string;
  onChange: (newText: string) => void;
  className?: string;
  tag?: 'h1' | 'h2' | 'h3' | 'p' | 'span' | 'button';
  style?: React.CSSProperties;
}

export const Editable: React.FC<EditableProps> = ({ text, onChange, className = '', tag: Tag = 'div', style }) => {
  const elementRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (elementRef.current && elementRef.current.innerText !== text) {
      elementRef.current.innerText = text;
    }
  }, [text]);

  const handleBlur = () => {
    if (elementRef.current) {
      onChange(elementRef.current.innerText);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      elementRef.current?.blur();
    }
  };

  return React.createElement(Tag, {
    ref: elementRef as any,
    contentEditable: true,
    suppressContentEditableWarning: true,
    onBlur: handleBlur,
    onKeyDown: handleKeyDown,
    className: `outline-none focus:ring-2 focus:ring-primary/40 focus:bg-primary/5 rounded px-2 -mx-2 transition-all cursor-text ${className}`,
    style
  }, text);
};
