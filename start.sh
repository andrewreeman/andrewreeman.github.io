#! /bin/zsh
# Runs the site locally at http://localhost:4321 with live reload.
# Astro needs Node 22 (see .node-version); this uses the copy in ~/.n if there is one.
[ -x "$HOME/.n/bin/node" ] && export PATH="$HOME/.n/bin:$PATH"
[ -d node_modules ] || npm install
npm run dev
