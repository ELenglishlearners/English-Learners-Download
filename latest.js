// Shows the latest version and its size. The download button works without it.
(async () => {
  const button = document.getElementById('download');
  const label = document.getElementById('version');
  try {
    const response = await fetch('https://api.github.com/repos/ELenglishlearners/English-Learners-Download/releases/latest');
    if (response.status === 404) {
      // Nothing is released yet.
      button.removeAttribute('href');
      button.textContent = 'Coming soon';
      return;
    }
    if (!response.ok) return;
    const release = await response.json();
    const apk = release.assets.find((asset) => asset.name === 'EnglishLearners.apk');
    if (!apk) return;
    const version = release.tag_name.replace(/^v/, '');
    label.textContent = `Version ${version} · ${Math.round(apk.size / 1e6)} MB · Android 7 or newer`;
  } catch {
    // Offline or blocked: the plain link is still there.
  }
})();
