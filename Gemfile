source "https://rubygems.org"

# ---------------------------------------------------------------------------
# Jekyll
# ---------------------------------------------------------------------------
# Plain Jekyll 4.4 instead of the `github-pages` gem. github-pages pins
# commonmarker 0.23.x, which requires Ruby < 4.0, so it can't be installed on
# Ruby 4. The site is deployed by .github/workflows/jekyll.yml
# (GitHub Actions), so it doesn't need the github-pages gem.
gem "jekyll", "~> 4.4"

group :jekyll_plugins do
  gem "jekyll-sitemap", "~> 1.4"
end

# ---------------------------------------------------------------------------
# Ruby 3.4 / 4.0 compatibility
# ---------------------------------------------------------------------------
# These used to ship with Ruby as default gems. Ruby 3.4 and 4.0 made them
# bundled gems, which Bundler only loads when they're in the Gemfile.
# Jekyll and its dependencies (safe_yaml, liquid, i18n) still `require` them.
gem "logger",     ">= 1.6"   # jekyll (bundled gem since Ruby 4.0)
gem "ostruct",    ">= 0.6"   # dependency tree (bundled gem since Ruby 4.0)
gem "csv",        ">= 3.0"   # jekyll (bundled gem since Ruby 3.4)
gem "base64",     ">= 0.2"   # safe_yaml (bundled gem since Ruby 3.4)
gem "bigdecimal", ">= 3.1"   # liquid (bundled gem since Ruby 3.4)

# Local dev server for `jekyll serve` (removed from Ruby in 3.0)
gem "webrick", "~> 1.8"

# ---------------------------------------------------------------------------
# Platform-specific
# ---------------------------------------------------------------------------
# Windows and JRuby do not include zoneinfo files.
platforms :windows, :jruby do
  gem "tzinfo", ">= 1", "< 3"
  gem "tzinfo-data"
end
