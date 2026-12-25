// Points the download links straight at the newest files. Without this they open the release page.
fetch('https://api.github.com/repos/manhhnit/sonarsnap/releases/latest')
  .then(r => r.ok ? r.json() : Promise.reject(r.status))
  .then(release => {
    for (const link of document.querySelectorAll('[data-file]')) {
      const file = release.assets.find(a => a.name.endsWith(link.dataset.file));
      if (file && file.browser_download_url.startsWith('https://github.com/manhhnit/sonarsnap/')) link.href = file.browser_download_url;
    }
    const setup = release.assets.find(a => a.name.endsWith('-setup.exe'));
    if (setup) document.getElementById('version').textContent = `${release.tag_name.replace('v', '')}, ${Math.round(setup.size / 1e6)} MB. `;
  })
  .catch(() => {});
