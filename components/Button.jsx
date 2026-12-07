import { ArrowUpRight } from './ArrowUpRight.jsx';

/* One source of truth: every visual value lives in components.css under .btn.
   This component only picks the classes, so the CSS and the React export can no
   longer drift apart. */
const VARIANT_CLASS = { primary: '', ink: 'ink', outline: 'out', ghost: 'ghost', warning: 'warning', danger: 'danger' };
const SIZE_CLASS = { lg: '', sm: 'sm', xs: 'xs', xxs: 'xxs' };

/** Manaferra button — signature right-side icon tile, 7px radius, no shadow. */
export function Button({ variant = 'primary', size = 'lg', icon = true, surf = false, type = 'button', children, onClick, className = '', ...rest }) {
  const iconOnly = icon === 'only';
  const cls = ['btn', VARIANT_CLASS[variant] ?? '', SIZE_CLASS[size] ?? '', surf ? 'surf' : '', iconOnly ? 'io' : icon ? '' : 'plain', className].filter(Boolean).join(' ');
  return (
    <button type={type} className={cls} onClick={onClick} {...rest}>
      {!iconOnly && <span>{children}</span>}
      {icon && (
        <span className="tile"><ArrowUpRight /></span>
      )}
    </button>
  );
}
