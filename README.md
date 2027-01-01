# Cheng Hu · 胡成

[Bilingual academic homepage](https://hucheng-iie.github.io/) built with Jekyll and GitHub Pages, based on AcademicPages.

## Updating the site

- Edit the short bio and research statement in `_pages/about.md`. Contact links come from `author` in `_config.yml`.
- Edit the project in `_includes/project.html`, and education and awards in `_includes/background.html`. Both pages use these sections.
- Update the remaining CV entries in `_pages/cv.html`. The CV’s print button exports the current language using the browser’s PDF option.
- To add a paper, copy one Markdown file in `_publications/`, then change its permalink, author list, date, venue, publication details, DOI, citation key and summaries. The publication list, paper page, BibTeX entry and CV use the same record. Omit optional fields like `pdf`, `code` and `oral` when they do not apply.
- To feature a paper on the homepage, set `selected: true` and give it a unique numeric `priority`. Lower numbers appear first. Other lists use the publication date.
- The shared page layout is in `_layouts/academic.html`. Styles, including printing, live in `assets/css/academic.css`. The site remembers the language selected by each visitor in local storage.

## Local preview

With Ruby and Bundler installed, run `bundle install` and `bundle exec jekyll serve`. Check the homepage, publications, and CV in both languages at [localhost](http://localhost:4000/).
