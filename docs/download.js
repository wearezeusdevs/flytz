// Sur GitHub Pages, l'adresse de la page donne le dépôt : utilisateur.github.io/depot. Les fichiers viennent de sa Release.
const VERSION = "2.12.1";
const owner = location.hostname.match(/^([a-z0-9-]+)\.github\.io$/i)?.[1];
if (owner) {
  const folder = location.pathname.split("/")[1];
  const repository = folder && !folder.includes(".") ? folder : `${owner}.github.io`;
  for (const link of document.querySelectorAll("[data-file]")) {
    link.href = `https://github.com/${owner}/${repository}/releases/download/v${VERSION}/${link.dataset.file}`;
  }
  document.querySelector(".downloads").hidden = false;
  document.querySelector(".status").hidden = true;
}
