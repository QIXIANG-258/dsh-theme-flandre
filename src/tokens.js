/**
 * dsh-theme-flandre — Dual-mode DSH `--dsw-*` token overrides.
 *
 * Dark:  「绯夜地下室」 — deep burgundy-charcoal ground, warm ivory ink,
 *        scarlet crimson accent, champagne gold hairlines, 7-color crystal accents.
 * Light: 「绯红羊皮纸」 — warm parchment ground, deep cocoa ink,
 *        deep crimson accent, antique bronze hairlines (never washes out).
 *
 * Passed directly to `ctx.theme.overrideTokens('dsh-theme-flandre', ...)` so
 * switching Light / Dark / System in DSH Settings automatically switches both palettes.
 */

export const FLANDRE_TOKEN_OVERRIDES = Object.freeze({
  // Base canvas & layered surfaces
  '--dsw-alias-bg-base': { light: '#F4ECE2', dark: '#140E10' },
  '--dsw-alias-bg-document-preview': { light: '#ECE1D4', dark: '#171012' },
  '--dsw-alias-bg-document-selection': { light: 'rgba(184, 41, 61, 0.22)', dark: 'rgba(214, 56, 75, 0.30)' },
  '--dsw-alias-bg-layer-1': { light: '#FAF4EE', dark: '#1B1316' },
  '--dsw-alias-bg-layer-2': { light: '#F0E5D9', dark: '#22181C' },
  '--dsw-alias-bg-layer-3': { light: '#E8DACB', dark: '#2A1D22' },
  '--dsw-alias-bg-module-platform': { light: '#ECE1D4', dark: '#1A1215' },
  '--dsw-alias-bg-multi-select': { light: '#EFE4D7', dark: '#251A1E' },
  '--dsw-alias-bg-overlay': { light: '#EAE0D3', dark: '#2B1E23' },
  '--dsw-alias-bg-skeleton': { light: 'rgba(158, 116, 56, 0.10)', dark: 'rgba(216, 182, 128, 0.08)' },

  // Borders & hairlines (antique bronze in light / champagne gold in dark)
  '--dsw-alias-border-l1': { light: 'rgba(158, 116, 56, 0.14)', dark: 'rgba(216, 182, 128, 0.09)' },
  '--dsw-alias-border-l2': { light: 'rgba(158, 116, 56, 0.22)', dark: 'rgba(216, 182, 128, 0.16)' },
  '--dsw-alias-border-l2-darkmode-thin': { light: 'rgba(158, 116, 56, 0.18)', dark: 'rgba(216, 182, 128, 0.12)' },
  '--dsw-alias-border-l3': { light: 'rgba(158, 116, 56, 0.28)', dark: 'rgba(216, 182, 128, 0.21)' },
  '--dsw-alias-border-l4': { light: 'rgba(158, 116, 56, 0.38)', dark: 'rgba(216, 182, 128, 0.30)' },
  '--dsw-alias-border-selected': { light: '#9E7438', dark: '#D8B680' },
  '--dsw-alias-appearance-selected-border': { light: '#B8293D', dark: '#E84A5F' },
  '--dsw-alias-appearance-selected-fill': { light: 'rgba(184, 41, 61, 0.11)', dark: 'rgba(214, 56, 75, 0.20)' },

  // Typography & Ink hierarchy (deepened light cocoa inks for high contrast over sunlit parchment & wallpapers)
  '--dsw-alias-label-primary': { light: '#1E1316', dark: '#F0E8EA' },
  '--dsw-alias-label-primary-dimmed': { light: '#302025', dark: '#E3D7DA' },
  '--dsw-alias-label-primary-bluish': { light: '#7A1927', dark: '#F6CFD6' },
  '--dsw-alias-label-primary-foreground': { light: '#FAF4EE', dark: '#FFF6F7' },
  '--dsw-alias-label-primary-inverted': { light: '#FAF4EE', dark: '#140E10' },
  '--dsw-alias-label-on-color': { light: '#FAF4EE', dark: '#FFF6F7' },
  '--dsw-alias-label-secondary': { light: '#4A383E', dark: '#B7A2A8' },
  '--dsw-alias-label-tertiary': { light: '#614E54', dark: '#968088' },
  '--dsw-alias-label-caption': { light: '#7A646B', dark: '#776168' },
  '--dsw-alias-label-dimmed': { light: '#A89790', dark: '#56434A' },
  '--dsw-alias-menu-icon': { light: '#3D2B31', dark: '#E3D7DA' },
  '--dsw-alias-label-deep-diving': { light: '#A02234', dark: '#E8B858' },
  '--dsw-alias-label-deep-diving-shimmer': { light: '#D6384B', dark: '#FDE68A' },

  // Brand & interactive actions
  '--dsw-alias-brand-primary': { light: '#B8293D', dark: '#E84A5F' },
  '--dsw-alias-brand-primary-new-colorprimary-new-color': { light: '#B8293D', dark: '#E84A5F' },
  '--dsw-alias-brand-primary-invert': { light: '#261A1D', dark: '#F0E8EA' },
  '--dsw-alias-brand-text': { light: '#261A1D', dark: '#F0E8EA' },
  '--dsw-alias-button-primary-fill': { light: '#B8293D', dark: '#D6384B' },
  '--dsw-alias-button-primary-hover': { light: '#9E1F31', dark: '#E84A5F' },
  '--dsw-alias-button-primary-dimmed': { light: '#E6D8CB', dark: '#312228' },
  '--dsw-alias-button-contrast-fill': { light: '#5C1B26', dark: '#E8B858' },
  '--dsw-alias-button-elevated-fill': { light: 'rgba(250, 244, 238, 0.86)', dark: 'rgba(34, 24, 28, 0.82)' },
  '--dsw-alias-button-floating-fill': { light: 'rgba(250, 244, 238, 0.90)', dark: 'rgba(33, 23, 27, 0.86)' },
  '--dsw-alias-button-floating-hover': { light: 'rgba(240, 229, 217, 0.96)', dark: 'rgba(46, 32, 37, 0.94)' },
  '--dsw-alias-button-ghost-active-border': { light: 'rgba(158, 116, 56, 0.44)', dark: 'rgba(216, 182, 128, 0.40)' },
  '--dsw-alias-button-ghost-active-fill': { light: 'rgba(184, 41, 61, 0.11)', dark: 'rgba(214, 56, 75, 0.20)' },
  '--dsw-alias-button-ghost-active-hover': { light: 'rgba(184, 41, 61, 0.17)', dark: 'rgba(214, 56, 75, 0.28)' },
  '--dsw-alias-button-info-fill': { light: '#B8293D', dark: '#D6384B' },
  '--dsw-alias-button-info-hover': { light: '#9E1F31', dark: '#E84A5F' },
  '--dsw-alias-interactive-bg-hover': { light: 'rgba(184, 41, 61, 0.08)', dark: 'rgba(214, 56, 75, 0.11)' },
  '--dsw-alias-interactive-bg-active': { light: 'rgba(184, 41, 61, 0.14)', dark: 'rgba(214, 56, 75, 0.19)' },
  '--dsw-alias-interactive-bg-hover-accent': { light: 'rgba(184, 41, 61, 0.18)', dark: 'rgba(214, 56, 75, 0.24)' },
  '--dsw-alias-interactive-bg-hover-solid': { light: '#E9DDD0', dark: '#2C1F24' },

  // Cards, menus & tooltips
  '--dsw-alias-card-fill': { light: 'rgba(250, 244, 238, 0.84)', dark: 'rgba(30, 21, 25, 0.78)' },
  '--dsw-alias-card-fill-hover': { light: 'rgba(244, 236, 226, 0.94)', dark: 'rgba(42, 29, 34, 0.88)' },
  '--dsw-alias-card-tile-fill': { light: 'rgba(250, 244, 238, 0.62)', dark: 'rgba(240, 232, 234, 0.05)' },
  '--dsw-menu-surface-fill': { light: 'rgba(250, 244, 238, 0.84)', dark: 'rgba(28, 19, 23, 0.84)' },
  '--dsw-alias-menu-group-header-fill': { light: 'rgba(244, 236, 226, 0.94)', dark: 'rgba(28, 19, 23, 0.94)' },
  '--dsw-specific-menu': { light: 'rgba(250, 244, 238, 0.84)', dark: 'rgba(28, 19, 23, 0.84)' },
  '--dsw-specific-selector': { light: '#EFE4D7', dark: '#261A1E' },
  '--dsw-specific-tip': { light: '#EFE4D7', dark: '#261A1E' },
  '--dsw-alias-tooltip-bg': { light: '#342327', dark: '#2E2025' },
  '--dsw-alias-tooltip-label': { light: '#FAF4EE', dark: '#F5ECEE' },
  '--dsw-alias-toast-bg': { light: '#342327', dark: '#2E2025' },
  '--dsw-alias-toast-label': { light: '#FAF4EE', dark: '#F5ECEE' },
  '--dsw-alias-toast-action': { light: '#E8B858', dark: '#E8B858' },
  '--dsw-alias-hovercard-bg': { light: '#2C1D21', dark: '#291C21' },

  // Semantic crystal colors (Flandre's 7-crystal wing palette)
  '--dsw-alias-link': { light: '#0369A1', dark: '#38BDF8' },
  '--dsw-alias-state-business-primary': { light: '#B8293D', dark: '#E84A5F' },
  '--dsw-alias-state-business-tertiary': { light: 'rgba(184, 41, 61, 0.12)', dark: 'rgba(214, 56, 75, 0.22)' },
  '--dsw-alias-state-done-primary': { light: '#7E22CE', dark: '#A855F7' },
  '--dsw-alias-state-success-primary': { light: '#1F7A53', dark: '#52B788' },
  '--dsw-alias-state-success-secondary': { light: '#2D9A6A', dark: '#6EE7B7' },
  '--dsw-alias-state-warn-primary': { light: '#B45309', dark: '#E8B858' },
  '--dsw-alias-state-warn-label': { light: '#9A4809', dark: '#E8B858' },
  '--dsw-alias-state-error-primary': { light: '#C81E35', dark: '#F2526B' },
  '--dsw-alias-trajectory-accent': { light: '#B8293D', dark: '#E84A5F' },
  '--dsw-alias-chart-messages': { light: '#B8293D', dark: '#E84A5F' },
  '--dsw-alias-chart-tools': { light: '#7E22CE', dark: '#A855F7' },
  '--dsw-alias-chart-system': { light: '#9E7438', dark: '#E8B858' },

  // Markdown & code surfaces (translucent to harmonize with Antigravity wallpaper layering)
  '--dsw-alias-markdown-code-block': { light: 'rgba(240, 229, 217, 0.76)', dark: 'rgba(29, 20, 23, 0.74)' },
  '--dsw-alias-markdown-code-block-banner': { light: 'rgba(232, 218, 203, 0.86)', dark: 'rgba(38, 26, 30, 0.84)' },
  '--dsw-alias-markdown-code-segment-selected': { light: '#FAF4EE', dark: '#2E2025' },
  '--dsw-alias-markdown-code-segment-unselected': { light: '#EFE4D7', dark: '#21171B' },
  '--dsw-alias-markdown-inline-code': { light: 'rgba(48, 32, 37, 0.065)', dark: 'rgba(240, 232, 234, 0.08)' },
  '--dsw-alias-markdown-tag': { light: 'rgba(184, 41, 61, 0.10)', dark: 'rgba(214, 56, 75, 0.16)' },
  '--dsw-alias-markdown-citation': { light: 'rgba(158, 116, 56, 0.16)', dark: 'rgba(216, 182, 128, 0.16)' },
  '--dsw-alias-turn-trigger-bg': { light: 'rgba(240, 229, 217, 0.72)', dark: 'rgba(34, 24, 28, 0.72)' },
  '--dsw-alias-turn-trigger-bg-hover': { light: 'rgba(184, 41, 61, 0.10)', dark: 'rgba(214, 56, 75, 0.16)' },

  // Specific surfaces: sidebar, composer input, user prompt bubble
  '--dsw-specific-sidebar-fill': { light: '#ECE1D4', dark: '#181013' },
  '--dsw-specific-sidebar-nav-item-active': { light: 'rgba(184, 41, 61, 0.12)', dark: 'rgba(214, 56, 75, 0.20)' },
  '--dsw-specific-sidebar-nav-item-active-accent': { light: 'rgba(184, 41, 61, 0.18)', dark: 'rgba(214, 56, 75, 0.28)' },
  '--dsw-specific-input-major': { light: '#FAF4EE', dark: '#20161A' },
  '--dsw-specific-login-input': { light: '#FAF4EE', dark: '#1C1316' },
  '--dsw-specific-bubble': { light: 'rgba(184, 41, 61, 0.10)', dark: 'rgba(214, 56, 75, 0.16)' },
  '--dsw-specific-bubble-highlight': { light: 'rgba(184, 41, 61, 0.18)', dark: 'rgba(214, 56, 75, 0.26)' },
  '--dsw-specific-sidebar-right-flash': { light: '#B8293D', dark: '#E8B858' },

  // Native empty-state illustrations (ScheduleEmptyIllustration / TaskManagerPage)
  '--dsw-alias-illustration-background': { light: '#EDE1D3', dark: '#24171D' },
  '--dsw-alias-illustration-backing': { light: '#DFCBB6', dark: '#36222B' },
  '--dsw-alias-illustration-surface': { light: '#FAF4EE', dark: '#2B1B22' },
  '--dsw-alias-illustration-detail': { light: '#A8783E', dark: '#C9A26B' },
  '--dsw-alias-illustration-inset': { light: '#FAF4EE', dark: '#1E1318' },
  '--dsw-alias-illustration-shadow': { light: 'rgba(158, 116, 56, 0.16)', dark: 'rgba(0, 0, 0, 0.36)' },

  // Scrollbars
  '--dsw-alias-scrollbar-bg-l1': { light: 'rgba(184, 41, 61, 0.22)', dark: 'rgba(214, 56, 75, 0.28)' },
  '--dsw-alias-scrollbar-hover-l1': { light: 'rgba(184, 41, 61, 0.44)', dark: 'rgba(214, 56, 75, 0.50)' },
  '--dsw-alias-scrollbar-bg-l2': { light: 'rgba(158, 116, 56, 0.26)', dark: 'rgba(216, 182, 128, 0.26)' },
  '--dsw-alias-scrollbar-hover-l2': { light: 'rgba(158, 116, 56, 0.48)', dark: 'rgba(216, 182, 128, 0.48)' },
})

export const FLANDRE_PRISM_COLORS = Object.freeze([
  '#E84A5F',
  '#F28C38',
  '#E8B858',
  '#52B788',
  '#38BDF8',
  '#6366F1',
  '#A855F7',
])

export const FLANDRE_SPLASH_PALETTES = Object.freeze({
  dark: ['#D6384B', '#9E1428', '#F2526B', '#730A1A', '#E8B858'],
  light: ['#B8293D', '#8C1426', '#D6384B', '#5E0B18', '#B87A24'],
})
