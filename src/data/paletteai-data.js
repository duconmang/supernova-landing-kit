/* ===== PALETTEAI MOCK DATA ===== */

export const userProfile = {
  name: 'Dev Sang',
  avatar: '🎨',
  plan: 'Pro',
};

export const currentPalette = {
  name: 'Cyberpunk Neon',
  prompt: 'A futuristic city street at night, raining, neon signs, cyberpunk style',
  imageUrl: 'https://images.unsplash.com/photo-1515694346937-94d85e41e6f0?auto=format&fit=crop&q=80',
  colors: [
    { hex: '#0B0F19', name: 'Void Black', locked: true, id: 'c1' },
    { hex: '#1D2745', name: 'Deep Space', locked: false, id: 'c2' },
    { hex: '#F92672', name: 'Neon Pink', locked: false, id: 'c3' },
    { hex: '#66D9EF', name: 'Cyan Glow', locked: true, id: 'c4' },
    { hex: '#A6E22E', name: 'Toxic Green', locked: false, id: 'c5' },
  ]
};

export const currentShades = {
  primary: '#F92672',
  shades: [
    { weight: 100, hex: '#FCE4EC' },
    { weight: 300, hex: '#F06292' },
    { weight: 500, hex: '#F92672', active: true },
    { weight: 700, hex: '#C2185B' },
    { weight: 900, hex: '#880E4F' },
  ]
};

export const recentPalettes = [
  { name: 'Autumn Forest', colors: ['#4A2E15', '#A34F1A', '#DF8D2D', '#ECD587', '#5E6D38'] },
  { name: 'Retro Sunset', colors: ['#29183C', '#672154', '#BD355C', '#F17D59', '#FFD275'] },
  { name: 'Minimal Mono', colors: ['#F8F9FA', '#DEE2E6', '#ADB5BD', '#495057', '#212529'] },
  { name: 'Ocean Depth', colors: ['#03045E', '#0077B6', '#00B4D8', '#90E0EF', '#CAF0F8'] },
];

export const wcagContrast = {
  foreground: '#F92672',
  background: '#0B0F19',
  ratio: '5.2:1',
  largeFixed: true, // AA passing
  normalFixed: true, // AA passing
};

export const cssCodeSnippet = `:root {
  --color-void-black: #0B0F19;
  --color-deep-space: #1D2745;
  --color-neon-pink: #F92672;
  --color-cyan-glow: #66D9EF;
  --color-toxic-green: #A6E22E;
}`;
