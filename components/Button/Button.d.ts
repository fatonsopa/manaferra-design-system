export interface ButtonProps {
  /** Fill treatment */
  variant?: 'primary' | 'ink' | 'outline' | 'ghost' | 'warning' | 'danger';
  /** Height scale */
  size?: 'lg' | 'sm' | 'xs' | 'xxs';
  /** true = label + arrow tile, false = label only, 'only' = icon-only control */
  icon?: boolean | 'only';
  /** Outline on a cream body — pairs with variant="outline" */
  surf?: boolean;
  /** Defaults to "button" — set "submit" inside a form */
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  children?: React.ReactNode;
  onClick?: () => void;
  /** Extra classes appended to the .btn class list */
  className?: string;
  /** aria-* and data-* attributes pass through to the underlying <button> */
  [attr: `aria-${string}`]: string | boolean | undefined;
  [attr: `data-${string}`]: string | number | boolean | undefined;
}
export declare function Button(props: ButtonProps): JSX.Element;
