# Introduction Team — Single-Page Website

Open `index.html` in a browser. No build step or server needed.

## Project structure

```
index.html              Page structure (rarely edited)
css/style.css           All styles / theme colors (UofL red: #C71E3A)
js/
  main.js               Rendering & interaction logic (rarely edited)
  data/
    recommendations.js  Recommendations list
    projects.js         Team's Work projects
    team-members.js     Committee member list
    charge.js           Standing Committee Charge text
assets/images/
  projects/             Project card images
  members/              Member photos (unused by the current list layout)
```

## Pagination

Each section shows a subset per page — page size is set in `js/main.js`
(`SECTIONS` object):

| Section          | Data file                   | Items / page |
|------------------|-----------------------------|--------------|
| Committee Charge | `js/data/charge.js`         | all          |
| Recommendations  | `js/data/recommendations.js`| 4            |
| Team's Work      | `js/data/projects.js`       | 6            |
| Team Members     | `js/data/team-members.js`   | all (max 100)|

Pages appear automatically when there are more items than fit one page —
no other changes needed when adding entries.

## How to update content

**Add/edit a recommendation** — open `js/data/recommendations.js`, copy an
object in the array, change `id`, `title`, and `content` (HTML).

**Add/edit a project** — open `js/data/projects.js`, copy an object, change
`id`, `title`, `video`, `image`, `shortDesc`, `fullContent` (HTML).
Put the image in `assets/images/projects/`.

`video` is the video link played in the popup. Supported formats:

- YouTube — `https://www.youtube.com/watch?v=XXXXXXXXXXX`
- Panopto — `https://<site>.hosted.panopto.com/Panopto/Pages/Viewer.aspx?id=<uuid>`
  (rewritten to `Embed.aspx` automatically, so the existing share link works)
- Vimeo — `https://vimeo.com/XXXXXXXXX`
- A direct media file — `.mp4`, `.webm`, `.ogg`, `.mov`, `.m4v`

Anything else (or an empty `video`) falls back to the card image in the popup.
A "Watch on …" link under the player always opens the original `video` URL in
a new tab, which is the safety net if a video host refuses to be embedded.

Only the first section of `fullContent` — the `Project Overview` heading and
its paragraph — is shown under the video; the rest of the sections are kept in
the file but hidden.

**Add/edit a team member** — open `js/data/team-members.js`, copy an object,
change `id`, `name`, `role`, and `link` (personal page opened in a new tab
when the name is clicked). `image` and `bio` are kept in the file but are not
rendered by the current list layout.

**Edit the Standing Committee Charge** — open `js/data/charge.js`. Each object
in `items` is one numbered point: `lead` is the bold intro sentence and
`subItems` is the array of lettered (a, b, c, …) sub-points. An object with
only `note` is shown as a muted call-out box instead (used for the
"outside the scope" statement).

**Change colors / layout** — edit the CSS variables at the top of
`css/style.css`.

Note: `id` values must be unique, no spaces. The project modal image/video is
inserted automatically — do not include `<img>` tags in `fullContent`.
