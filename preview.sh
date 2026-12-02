#!/bin/bash
# ------------------------------------------------------------
# preview.sh: start a local preview of the website.
# Usage (in Terminal, inside this folder):   ./preview.sh
# Then open http://localhost:4000 and press Ctrl+C to stop.
#
# Works like a Python virtual environment: it always uses the same
# pinned Ruby (3.3.11) and the packages stored in vendor/bundle,
# so nothing on the rest of your Mac is touched or updated.
# ------------------------------------------------------------
cd "$(dirname "$0")"                       # run from the site folder
BUNDLE=~/.rbenv/versions/3.3.11/bin/bundle # the pinned Ruby's bundler
export LANG=en_US.UTF-8 LC_ALL=en_US.UTF-8 # read characters like "—"
$BUNDLE install --quiet                    # only installs if something is missing
# --unpublished: also show drafts (files with "published: false"),
# which are never built on the live site.
$BUNDLE exec jekyll serve --livereload --unpublished   # build + serve, refreshes on save
