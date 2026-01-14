export type Size = 'sm' | 'md' | 'lg';

export type Variant = 'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'ghost';

export interface BaseComponentProps {
  disabled?: boolean;
  loading?: boolean;
  size?: Size;
}

export type ClickEvent = MouseEvent | KeyboardEvent;

