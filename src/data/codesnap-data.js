/* ===== CODESNAP MOCK DATA ===== */

export const userProfile = {
  name: 'Dev Sang',
  platform: 'Mac',
  defaultTheme: 'Aurora',
};

export const currentSnippet = {
  language: 'javascript',
  title: 'useDebounce.js',
  code: `import { useState, useEffect } from 'react';

export function useDebounce(value, delay) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => clearTimeout(handler);
  }, [value, delay]);

  return debouncedValue;
}`,
  tokens: [
    { text: 'import', type: 'keyword' }, { text: ' { useState, useEffect } ', type: 'default' }, { text: 'from', type: 'keyword' }, { text: " 'react';", type: 'string' },
    { text: '\n\n', type: 'default' },
    { text: 'export', type: 'keyword' }, { text: ' ', type: 'default' }, { text: 'function', type: 'keyword' }, { text: ' ', type: 'default' }, { text: 'useDebounce', type: 'function' }, { text: '(value, delay) {', type: 'default' },
    { text: '\n  ', type: 'default' },
    { text: 'const', type: 'keyword' }, { text: ' [debouncedValue, setDebouncedValue] ', type: 'default' }, { text: '=', type: 'operator' }, { text: ' ', type: 'default' }, { text: 'useState', type: 'function' }, { text: '(value);', type: 'default' },
    { text: '\n\n  ', type: 'default' },
    { text: 'useEffect', type: 'function' }, { text: '(() ', type: 'default' }, { text: '=>', type: 'operator' }, { text: ' {', type: 'default' },
    { text: '\n    ', type: 'default' },
    { text: 'const', type: 'keyword' }, { text: ' handler ', type: 'default' }, { text: '=', type: 'operator' }, { text: ' ', type: 'default' }, { text: 'setTimeout', type: 'function' }, { text: '(() ', type: 'default' }, { text: '=>', type: 'operator' }, { text: ' {', type: 'default' },
    { text: '\n      ', type: 'default' },
    { text: 'setDebouncedValue', type: 'function' }, { text: '(value);', type: 'default' },
    { text: '\n    }, delay);', type: 'default' },
    { text: '\n\n    ', type: 'default' },
    { text: 'return', type: 'keyword' }, { text: ' () ', type: 'default' }, { text: '=>', type: 'operator' }, { text: ' ', type: 'default' }, { text: 'clearTimeout', type: 'function' }, { text: '(handler);', type: 'default' },
    { text: '\n  }, [value, delay]);', type: 'default' },
    { text: '\n\n  ', type: 'default' },
    { text: 'return', type: 'keyword' }, { text: ' debouncedValue;', type: 'default' },
    { text: '\n}', type: 'default' },
  ]
};

export const themes = [
  { id: 'aurora', name: 'Aurora', bg: 'linear-gradient(135deg, #0f172a, #1e1b4b)', syntax: { keyword: '#c678dd', function: '#61afef', string: '#98c379', operator: '#56b6c2', default: '#abb2bf' } },
  { id: 'monokai', name: 'Monokai Pro', bg: 'linear-gradient(135deg, #2d2a2e, #1a1919)', syntax: { keyword: '#ff6188', function: '#a9dc76', string: '#ffd866', operator: '#ff6188', default: '#fcfcfa' } },
  { id: 'github', name: 'GitHub Light', bg: 'linear-gradient(135deg, #ffffff, #f0f2f5)', syntax: { keyword: '#d73a49', function: '#6f42c1', string: '#032f62', operator: '#005cc5', default: '#24292e' }, darkText: true },
];

export const aiExplanation = {
  summary: "A React Hook for delaying the update of a value.",
  details: [
    "Prevents excessive API calls when typing in a search box.",
    "Uses setTimeout to wait for 'delay' ms after the user stops typing.",
    "Cleans up the previous timeout if the value changes again before the delay ends."
  ]
};

export const historySnaps = [
  { title: 'fetchData.ts', time: '2 giờ trước', icon: '⚡' },
  { title: 'Button.tsx', time: 'Hôm qua', icon: '⚛️' },
  { title: 'DockerFile', time: '3 ngày trước', icon: '🐳' },
];
