#! /bin/zsh
# Runs the site locally at http://localhost:4321 with live reload.
# Uses the Node version in .node-version (fnm switches to it on cd).
[ -d node_modules ] || npm install
npm run dev
