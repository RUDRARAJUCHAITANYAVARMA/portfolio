# Chaitanya Varma Rudraraju - Terminal Portfolio

An interactive terminal-style portfolio for Chaitanya Varma Rudraraju, a Software Engineer at HashedIn by Deloitte.

The site presents professional experience, projects, research, education, skills, awards, contact details, and a downloadable resume through a command-line interface in the browser.

## Live Site

[rudrarajuchaitanyavarma.github.io/portfolio](https://rudrarajuchaitanyavarma.github.io/portfolio/)

## Features

- Terminal-inspired responsive interface
- Animated startup sequence
- Command history with Up and Down arrow keys
- Tab completion for supported commands
- Multiple themes: dark, light, amber, and green
- Clickable external links and email links
- Persistent browser-based guestbook
- Downloadable resume
- Automatic GitHub Pages deployment through GitHub Actions

## Commands

| Command | Description |
| --- | --- |
| `help` | Show all available commands |
| `about` | Display a short introduction |
| `experience` | Show professional experience |
| `projects` | Show projects built and maintained |
| `research` | Show published research |
| `skills` | Show languages, frameworks, and interests |
| `education` | Show degree and academic work |
| `awards` | Show awards and certifications |
| `now` | Show current areas of focus |
| `uses` | Show the tools and technologies used |
| `contact` | Show email, social, and project links |
| `resume` | Open the downloadable resume |
| `ls` | List portfolio sections as files |
| `cat <file>` | Display a portfolio section |
| `guestbook` | Read the guestbook |
| `guestbook add <message>` | Add an entry to the guestbook |
| `theme <name>` | Switch to `dark`, `light`, `amber`, or `green` |
| `banner` | Display the ASCII name banner |
| `clear` | Clear the terminal output |
| `whoami` | Display the current visitor name |
| `date` | Display the current date and time |
| `pwd` | Display the portfolio path |
| `echo <text>` | Print text in the terminal |

Aliases are also supported: `work` and `exp` open `experience`; `pubs` and `paper` open `research`; and `sign` opens `guestbook`.

## Project Structure

```text
.
├── index.html                              # Main terminal UI and component logic
├── portfolio-data.js                       # Profile, section content, links, and banner data
├── support.js                               # Generated Design Component runtime
├── Chaitanya_Varma_Rudraraju_Resume.pdf     # Downloadable resume
├── .github/workflows/pages.yml              # GitHub Pages deployment workflow
└── README.md                                # Project documentation
```

## Local Development

The site uses JavaScript modules, so serve it through a local HTTP server instead of opening `index.html` directly from the filesystem.

```bash
python3 -m http.server 8000
```

Open [http://localhost:8000/](http://localhost:8000/) in a browser.

## Customization

Most portfolio content can be updated in `portfolio-data.js`:

- Edit `PROFILE` for the name, role, contact information, links, and highlights.
- Edit `SECTIONS` to update the content displayed by commands.
- Edit `ORDER` to change the order shown by `help` and `ls`.
- Edit `THEMES` in `index.html` to change terminal colors.

The runtime in `support.js` is generated and should not be edited directly. The source runtime is maintained separately by the Design Component tooling.

## Deployment

Every push to `main` runs `.github/workflows/pages.yml`, which publishes the repository root to GitHub Pages.

The repository is available at [github.com/RUDRARAJUCHAITANYAVARMA/portfolio](https://github.com/RUDRARAJUCHAITANYAVARMA/portfolio).

## Author

**Chaitanya Varma Rudraraju**

- [GitHub](https://github.com/RUDRARAJUCHAITANYAVARMA)
- [LinkedIn](https://linkedin.com/in/chaitanya5210)
- [PyPI: methodtracer](https://pypi.org/project/methodtracer/)
- [Daily Digest](https://dailydigest.in/)