# Pooja Modi — Personal Portfolio

A static, content-driven portfolio built with plain HTML, CSS and vanilla JavaScript. It is designed for free hosting on GitHub Pages and straightforward maintenance by another AI assistant.

## Technology rules

- Plain HTML + CSS + vanilla JavaScript only.
- No frameworks, package managers, build tools or npm.
- All editable portfolio content is in `data/content.json`.
- All design tokens are in `css/theme.css`.
- `js/app.js` reads JSON and renders the pages. It contains presentation logic, not profile or project copy.
- No data files, PBIX files or full project source files are offered for download.

## File structure

```text
pooja-modi-portfolio/
├── index.html
├── README.md
├── data/
│   └── content.json
├── css/
│   └── theme.css
├── js/
│   └── app.js
└── projects/
    ├── construction-cost-demand/
    │   └── README.md
    ├── tender-intelligence/
    │   └── README.md
    ├── rental-market/
    │   └── README.md
    ├── nz-energy-pipeline/
    │   └── README.md
    └── project-05/
        └── README.md
```

Add project media inside the matching project folder. Recommended filenames are `architecture.png`, `screenshot-01.png`, `screenshot-02.png`, etc. Do not add downloadable datasets, `.pbix` files, credentials or full source files.

## Pages and navigation

The site uses hash navigation:
- `/#home` — home
- `/#projects` — project grid
- `/#project/construction-cost-demand` — one reusable project detail template
- `/#about` — about and contact
- `/#contact` — about and contact, scrolled to contact

The same project template is used for every entry in `projects`.

## Exact `data/content.json` schema

The JSON file must contain one top-level object with exactly these content groups:

### 1. `profile` — object

| Field | Type | Required | Meaning |
|---|---|---:|---|
| `name` | string | yes | Display name |
| `headline` | string | yes | Short professional headline |
| `location` | string | yes | City/region/country |
| `photo` | string | yes | Relative image path or full HTTPS image URL; empty string hides photo |
| `summary` | string | yes | Short professional biography |
| `linkedin` | string | yes | Full LinkedIn profile URL; empty string hides link |
| `email` | string | yes | Email address; empty string hides email link |

Example:

```json
"profile": {
  "name": "Pooja Modi",
  "headline": "Data & BI Analyst | Microsoft Fabric | Power BI",
  "location": "Auckland, New Zealand",
  "photo": "assets/pooja-profile.jpg",
  "summary": "Data and BI professional focused on practical analytics.",
  "linkedin": "https://www.linkedin.com/in/your-profile/",
  "email": "hello@example.com"
}
```

### 2. `certifications` — array of objects

Each object has:

| Field | Type | Required | Meaning |
|---|---|---:|---|
| `name` | string | yes | Certification display name |
| `code` | string | yes | Certification code, such as `PL-300` |
| `badge_image` | string | yes | Relative image path or HTTPS URL; empty string uses text only |

Example:

```json
"certifications": [
  {
    "name": "Power BI Data Analyst Associate",
    "code": "PL-300",
    "badge_image": "assets/badges/pl-300.png"
  }
]
```

### 3. `skills` — array of objects

Each object has:

| Field | Type | Required | Meaning |
|---|---|---:|---|
| `name` | string | yes | Skill or technology name |
| `level_text` | string | yes | Short, evidence-based description of how it is used |

Example:

```json
"skills": [
  {
    "name": "Power BI",
    "level_text": "Data modelling, reports and dashboards"
  }
]
```

Do not claim a proficiency level unless it can be supported by actual experience.

### 4. `projects` — array of objects

Every project object must include all fields below.

| Field | Type | Required | Meaning |
|---|---|---:|---|
| `id` | string | yes | Unique URL-safe folder and route ID; use lowercase kebab-case |
| `title` | string | yes | Project title |
| `platform` | string | yes | Main platform or technology label |
| `status` | string | yes | Exactly `live` or `coming soon` |
| `one_line_result` | string | yes | Short outcome statement for project card |
| `business_problem` | string | yes | Problem being addressed |
| `stakeholder` | string | yes | Intended business audience |
| `my_role` | string | yes | Work personally completed or planned |
| `tech_stack` | array of strings | yes | Technologies actually used or planned |
| `key_decisions` | array of strings | yes | Exactly three concise design/implementation decisions |
| `results` | array of strings | yes | Verified findings or outcomes; use `[]` until verified |
| `architecture_image` | string | yes | Relative path to architecture image; empty string if not available |
| `screenshots` | array of strings | yes | Relative paths or HTTPS URLs for screenshots |
| `video_url` | string | yes | HTTPS video URL; empty string if none |
| `code_excerpt` | string | yes | Approved code excerpt, maximum 20 lines; empty string if none |
| `github_url` | string | yes | Public repository URL; empty string if none |
| `summary_what` | string | yes | What the project is |
| `summary_how` | string | yes | How it was approached |
| `summary_result` | string | yes | Result or intended outcome, clearly labelled if not yet achieved |

Example:

```json
"projects": [
  {
    "id": "example-project",
    "title": "Example Project",
    "platform": "Microsoft Fabric",
    "status": "coming soon",
    "one_line_result": "A concise project outcome statement.",
    "business_problem": "Describe the business problem.",
    "stakeholder": "Commercial and operational teams",
    "my_role": "Describe your personal contribution.",
    "tech_stack": ["Microsoft Fabric", "SQL", "Power BI"],
    "key_decisions": [
      "Decision one.",
      "Decision two.",
      "Decision three."
    ],
    "results": [],
    "architecture_image": "projects/example-project/architecture.png",
    "screenshots": [
      "projects/example-project/screenshot-01.png"
    ],
    "video_url": "",
    "code_excerpt": "",
    "github_url": "",
    "summary_what": "What the project is.",
    "summary_how": "How the project was completed.",
    "summary_result": "The verified result or intended outcome."
  }
]
```

### 5. Complete top-level example

The following is the required shape. Keep all five top-level keys:

```json
{
  "profile": {},
  "certifications": [],
  "skills": [],
  "projects": []
}
```

The objects inside each group must follow the field tables above. Do not rename fields or change data types.

## Adding a project — exact process

1. Create `projects/<new-project-id>/`.
2. Add `architecture.png` and any watermarked PNG screenshots to that folder.
3. Add one complete project object to `data/content.json`.
4. Set `id` to the same folder name.
5. Check that every media path in JSON matches the actual filename and folder.
6. Validate the JSON syntax and test the project route, for example `/#project/new-project-id`.

No HTML, CSS or JavaScript changes are required to add a project.

## Updating content

- Profile, certifications, skills and project wording: edit only `data/content.json`.
- Colours, fonts, spacing, borders, glow and responsive styling: edit only the CSS variables at the top of `css/theme.css`.
- Rendering or navigation behaviour: edit `js/app.js` only when necessary.
- Do not add project-specific copy to HTML or JavaScript.
- Keep each file below approximately 300 lines when practical.

## Design tokens

`css/theme.css` contains the single source of truth for:
- colour palette and aurora glow
- body and heading font variables
- spacing scale
- content width
- border radius
- shadows and transitions

The font variables currently inherit the browser/system font because the final font choice has not yet been supplied. Set `--font-body` and `--font-heading` when Pooja confirms the exact fonts.

## Local preview

Because the site loads JSON using `fetch()`, do not open `index.html` directly as a `file://` URL. Run a simple local static server from the project folder:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

This uses Python's built-in server only; it does not install dependencies or build the site.

## GitHub Pages deployment

1. Create a GitHub account or sign in.
2. Create a new public repository named `pooja-modi-portfolio` (or another preferred repository name).
3. Upload the contents of this folder to the repository root. `index.html` must be at the root, not inside another nested folder.
4. In GitHub, open **Settings → Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**.
6. Select branch `main` and folder `/ (root)`, then save.
7. Wait for GitHub Pages to publish. The public URL will usually be `https://<github-username>.github.io/pooja-modi-portfolio/`.
8. Open the published URL and test Home, Projects, each project page, About and Contact.
9. After any update, commit/push the changed files. GitHub Pages republishes automatically.

For a personal site at `https://<github-username>.github.io/`, name the repository exactly `<github-username>.github.io` and still publish from `main` / root.

## Public-site protection checklist

- Never commit credentials, API keys, private datasets or personal records.
- Never upload `.pbix`, `.xlsx` source datasets or full project source files.
- Only publish approved screenshots after watermarking and reviewing them.
- Publish only short, approved code excerpts (maximum 20 lines each).
- A public GitHub repository and GitHub Pages site can be copied. The copyright notice communicates your terms but cannot technically prevent copying.
- Do not assume a public GitHub repository is private; all repository contents are visible.

## Open Graph / LinkedIn preview note

The page includes Open Graph meta tags. JavaScript fills the title and description from `content.json` and uses the profile photo as the image when supplied. Some social preview crawlers do not execute JavaScript, so they may not see dynamically populated tags. For a guaranteed LinkedIn preview, a later enhancement may generate static per-site metadata during publishing, but that would introduce a generated file and must be reconciled with the one-content-file rule. The current version keeps editable content in `content.json` as requested.

## Maintenance handover prompt for Claude

You maintain this portfolio. Follow these rules:
1. Use only plain HTML, CSS and vanilla JavaScript. No frameworks, npm or build tools.
2. Keep all portfolio content in `data/content.json`.
3. Keep all design tokens in `css/theme.css`.
4. When adding a project, add one JSON object and one media folder only. Do not create project-specific page code.
5. Preserve the exact JSON schema and field names in this README.
6. Keep code excerpts at or below 20 lines. Never publish full source files, datasets or PBIX files.
7. Keep the copyright notice exactly as written in `js/app.js`.
8. Do not invent project results, experience, stakeholder endorsements or skill levels. Use empty arrays/strings until verified.
9. Test the site locally with `python -m http.server 8000` before publishing.
10. Keep each file under approximately 300 lines where practical.
