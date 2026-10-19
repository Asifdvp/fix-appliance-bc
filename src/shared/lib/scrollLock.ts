let locks = 0;

/**
 * Reference-counted page scroll lock shared by the mobile menu and the booking dialog,
 * so closing one overlay never unlocks the page while another is still open.
 * Returns the matching unlock function.
 */
export function lockScroll(): () => void {
  if (locks++ === 0) document.documentElement.style.overflow = "hidden";
  let released = false;
  return () => {
    if (released) return;
    released = true;
    if (--locks === 0) document.documentElement.style.overflow = "";
  };
}
