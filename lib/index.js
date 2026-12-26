/**
 * dsh-theme-flandre — Node host anchor.
 * All visual tokens, layout styling, wallpaper layers, and interactive effects
 * live in the standard `dsh.client` bundle (`./client`) and `./assets/*` exports
 * so the theme works uniformly across Web and Desktop surfaces.
 */
export const name = 'dsh-theme-flandre'

export function apply() {
  // No host-side side effects required; keeping this fiber active lets
  // @deepseek-ai/dsh-client-modules serve `./client` and `./assets/*`.
}
