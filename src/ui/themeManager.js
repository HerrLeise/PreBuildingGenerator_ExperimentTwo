export async function loadDefaultTheme() {
  const res = await fetch('./assets/themes/default.json');
  return res.json();
}

export function importThemeFromFile(file) {
  return file.text().then((text) => JSON.parse(text));
}

export function exportTheme(theme) {
  const blob = new Blob([JSON.stringify(theme, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `${theme.id || 'theme'}.json`;
  a.click();
  URL.revokeObjectURL(a.href);
}
