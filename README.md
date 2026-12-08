# Nagomi

This repository contains the public website for **Nagomi**, a Discord bot for
community support, server information, and useful slash commands.

The site is a dependency-free, static HTML and CSS project with JavaScript for
site configuration, navigation, themes, and cookie consent.

## Features

- **Support tickets:** Apply for staff, report a member, discuss a partnership,
  or request help.
- **Server guides:** Find server information and bot commands with `/help`,
  `/commands`, and `/channels`.
- **Bug reporting:** Send a report, Discord username, and account ID to the
  developer with `/bug-report`.
- **Command documentation:** Browse the available slash commands by category.
- **Responsive themes:** Choose a light or dark appearance, or follow the
  device setting.
- **Cookie controls:** Store theme preferences only after cookie consent.

Anonymous venting through Modmail is planned and is not currently available.

## Pages

- [Home](index.html) - Nagomi overview and key features.
- [Documentation](docs.html) - Slash command reference.
- [Terms of Service](terms.html) - Bot usage terms.
- [Privacy Policy](privacy.html) - Data and cookie practices.

## Project structure

```text
.
├── index.html   # Home page
├── docs.html    # Slash command documentation
├── terms.html   # Terms of Service
├── privacy.html # Privacy Policy
├── style.css    # Shared styles and responsive themes
├── script.js    # Shared configuration and interactions
└── README.md
```

## Local development

No build step or package installation is required. Serve the repository with a
local HTTP server:

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

You can also open the HTML files directly, but an HTTP server is recommended
because it provides more consistent browser behavior for local links and cookies.

## Configuration

Shared site values are stored in the `CONFIG` object near the top of
`script.js`, including:

- Bot and server names
- Website tagline
- Discord support URL
- Developer and bot repository URLs
- Last-updated date

The configuration is applied automatically to elements marked with
`data-bind` or `data-href`. Update these values in `script.js` rather than
duplicating them across every page.

## Theme and cookie behavior

The site follows the device's light or dark appearance until the user selects
another theme. A consent notice appears for first-time visitors.

- **Accept:** Allows Nagomi to save consent and the selected theme.
- **Reject:** Deletes Nagomi's consent and theme cookies and restores the device
  appearance.

The site does not use analytics or advertising cookies.

## Deployment

Upload or deploy the repository contents to any static web host. All pages
reference `style.css` and `script.js` directly, so no server-side runtime or
build pipeline is needed.

When deploying behind a subdirectory, keep all files together and retain
relative page and asset paths.

## Resources

- [Nagomi Discord server](https://discord.gg/VWuqRYqB3a)
- [Nagomi bot repository](https://github.com/mrrias/nagomi-bot)
