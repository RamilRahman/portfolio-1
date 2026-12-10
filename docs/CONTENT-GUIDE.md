# Content guide

All content lives in `content/` and is edited through Pages CMS (or directly in GitHub).

| Collection | Folder | Notes |
| --- | --- | --- |
| Site settings | `content/settings.json` | Name, intro, availability, years of experience, links |
| Projects | `content/projects/*.md` | One file per project |
| Articles | `content/articles/*.md` | One file per article |
| Experience | `content/experience/*.md` | `end` blank means present |

## Publishing

- `status: draft` keeps an entry off the site, out of links and out of the sitemap. Change it to `published` when ready.
- Screenshots go in `public/projects/`. A project without screenshots shows a placeholder card.
- The sample article has `sample: true`, which shows a "Sample" label. Set it to `false` when the real text replaces it.
- A missing or wrong field fails the build with the file name, so a bad edit never reaches the live site.

## Adding a project

1. Create `content/projects/<slug>.md` with the fields shown in an existing project.
2. Add `desktopImage` and `mobileImage` paths if you have screenshots.
3. Set `status: published`.
