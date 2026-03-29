/** Join class names; omit falsy values. */
export function cn(...classes) {
  return classes.filter(Boolean).join(' ')
}
