export const FLAVOR_NAMES = ['mocha', 'macchiato', 'frappe', 'latte'];

export const ACCENT_NAMES = [
  'rosewater',
  'flamingo',
  'pink',
  'mauve',
  'red',
  'maroon',
  'peach',
  'yellow',
  'green',
  'teal',
  'sky',
  'sapphire',
  'blue',
  'lavender',
];

export const DEFAULT_FLAVOR = 'mocha';
export const DEFAULT_ACCENT = 'mauve';

const THEME_STORAGE_KEY = 'ctp-theme';
const ACCENT_STORAGE_KEY = 'ctp-accent';

export const FLAVORS = {
  mocha: {
    dark: true,
    base: '#1e1e2e',
    mantle: '#181825',
    crust: '#11111b',
    surface0: '#313244',
    surface1: '#45475a',
    overlay1: '#7f849c',
    text: '#cdd6f4',
    subtext0: '#a6adc8',
    rosewater: '#f5e0dc',
    flamingo: '#f2cdcd',
    pink: '#f5c2e7',
    mauve: '#cba6f7',
    red: '#f38ba8',
    maroon: '#eba0ac',
    peach: '#fab387',
    yellow: '#f9e2af',
    green: '#a6e3a1',
    teal: '#94e2d5',
    sky: '#89dceb',
    sapphire: '#74c7ec',
    blue: '#89b4fa',
    lavender: '#b4befe',
  },
  macchiato: {
    dark: true,
    base: '#24273a',
    mantle: '#1e2030',
    crust: '#181926',
    surface0: '#363a4f',
    surface1: '#494d64',
    overlay1: '#8087a2',
    text: '#cad3f5',
    subtext0: '#a5adcb',
    rosewater: '#f4dbd6',
    flamingo: '#f0c6c6',
    pink: '#f5bde6',
    mauve: '#c6a0f6',
    red: '#ed8796',
    maroon: '#ee99a0',
    peach: '#f5a97f',
    yellow: '#eed49f',
    green: '#a6da95',
    teal: '#8bd5ca',
    sky: '#91d7e3',
    sapphire: '#7dc4e4',
    blue: '#8aadf4',
    lavender: '#b7bdf8',
  },
  frappe: {
    dark: true,
    base: '#303446',
    mantle: '#292c3c',
    crust: '#232634',
    surface0: '#414559',
    surface1: '#51576d',
    overlay1: '#838ba7',
    text: '#c6d0f5',
    subtext0: '#a5adce',
    rosewater: '#f2d5cf',
    flamingo: '#eebebe',
    pink: '#f4b8e4',
    mauve: '#ca9ee6',
    red: '#e78284',
    maroon: '#ea999c',
    peach: '#ef9f76',
    yellow: '#e5c890',
    green: '#a6d189',
    teal: '#81c8be',
    sky: '#99d1db',
    sapphire: '#85c1dc',
    blue: '#8caaee',
    lavender: '#babbf1',
  },
  latte: {
    dark: false,
    base: '#eff1f5',
    mantle: '#e6e9ef',
    crust: '#dce0e8',
    surface0: '#ccd0da',
    surface1: '#bcc0cc',
    overlay1: '#8c8fa1',
    text: '#4c4f69',
    subtext0: '#6c6f85',
    rosewater: '#dc8a78',
    flamingo: '#dd7878',
    pink: '#ea76cb',
    mauve: '#8839ef',
    red: '#d20f39',
    maroon: '#e64553',
    peach: '#fe640b',
    yellow: '#df8e1d',
    green: '#40a02b',
    teal: '#179299',
    sky: '#04a5e5',
    sapphire: '#209fb5',
    blue: '#1e66f5',
    lavender: '#7287fd',
  },
};

export function hexToRgb(hex) {
  const clean = hex.replace('#', '');
  return [
    parseInt(clean.slice(0, 2), 16),
    parseInt(clean.slice(2, 4), 16),
    parseInt(clean.slice(4, 6), 16),
  ];
}

export function getSavedTheme() {
  try {
    const savedFlavor = window.localStorage.getItem(THEME_STORAGE_KEY);
    const savedAccent = window.localStorage.getItem(ACCENT_STORAGE_KEY);
    return {
      flavor: FLAVOR_NAMES.includes(savedFlavor) ? savedFlavor : DEFAULT_FLAVOR,
      accent: ACCENT_NAMES.includes(savedAccent) ? savedAccent : DEFAULT_ACCENT,
    };
  } catch {
    return { flavor: DEFAULT_FLAVOR, accent: DEFAULT_ACCENT };
  }
}

export function applyTheme(flavor, accent) {
  const validFlavor = FLAVOR_NAMES.includes(flavor) ? flavor : DEFAULT_FLAVOR;
  const validAccent = ACCENT_NAMES.includes(accent) ? accent : DEFAULT_ACCENT;
  const root = document.documentElement;
  root.dataset.theme = validFlavor;
  root.dataset.accent = validAccent;
  root.style.colorScheme = FLAVORS[validFlavor].dark ? 'dark' : 'light';

  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', FLAVORS[validFlavor].base);

  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, validFlavor);
    window.localStorage.setItem(ACCENT_STORAGE_KEY, validAccent);
  } catch {
    // Ignore storage errors in private/restricted browsing contexts.
  }

  window.dispatchEvent(
    new CustomEvent('ctp-theme-change', {
      detail: { flavor: validFlavor, accent: validAccent },
    })
  );

  return { flavor: validFlavor, accent: validAccent };
}

export function cycleFlavor() {
  const { flavor, accent } = getSavedTheme();
  const next = FLAVOR_NAMES[(FLAVOR_NAMES.indexOf(flavor) + 1) % FLAVOR_NAMES.length];
  return applyTheme(next, accent);
}

export function cycleAccent() {
  const { flavor, accent } = getSavedTheme();
  const next = ACCENT_NAMES[(ACCENT_NAMES.indexOf(accent) + 1) % ACCENT_NAMES.length];
  return applyTheme(flavor, next);
}

export function resetTheme() {
  return applyTheme(DEFAULT_FLAVOR, DEFAULT_ACCENT);
}
