Roger E Portfolio
=================

Plain HTML, CSS and JavaScript. No build step.

Files
  index.html      the chooser page and version switcher
  data.js         all the content (projects, experience, skills, contact) - edit this to update every version at once
  v/              the four versions (manga, game, ascii, build), shared drawings and images

Run it locally
  The site uses JavaScript modules, so open it through a small local server, not by double-clicking index.html:
    cd Roger_E_Portfolio
    python -m http.server 8000
  then visit http://localhost:8000

Put it online (free)
  GitHub Pages: create a repository, upload these files to it, then Settings > Pages > Deploy from branch (main, root).
  Vercel or Netlify: drag this folder onto their dashboard.
