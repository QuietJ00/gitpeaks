# GitPeaks

Turn your Git history into a mountain range. Each week draws one ridge. Each burst of commits lifts a summit.

[**Try the live demo →**](https://quietj00.github.io/gitpeaks/) · [한국어](README.ko.md) · [Download the offline studio](docs/index.html) · [MIT](LICENSE)

![GitPeaks sample poster with 26 weekly ridges under an orange sun](docs/peaks.svg)

From any Git repository with Node.js 18+ and Git, run the following to create or replace `peaks.svg`.

```sh
npx github:QuietJ00/gitpeaks
```

## Make your first poster

1. Save [index.html](docs/index.html) using GitHub’s **Download raw file** button and open it in a browser. Try the four palettes with the sample history.
2. In a Git repository, run `git log --format=%ct > peaks.txt` in a UTF-8 shell.
3. Choose that file under **Use your Git history**, set the title, then export an SVG for your README or a 2400 × 1600 PNG for sharing.

The studio runs offline. No account, API token, server, or package install required. The example above uses synthetic commits.

## From the terminal

With Node.js 18+ and Git, run these commands from the GitPeaks source directory. No dependencies to install.

```sh
node cli.js --demo -o sample.svg
node cli.js ../your-project --title "My project" --theme Cobalt --weeks 52 -o poster.svg
node cli.js ../your-project -o my-studio.html
```

Install locally with `npm install -g .` to use `gitpeaks` from any repository. Running it without arguments writes `peaks.svg` in the current directory. Existing output files are replaced.

| Option | Choices | Default |
| --- | --- | --- |
| Repository path | Local checkout | Current directory |
| `--weeks` | 13, 26, 52 | 26 |
| `--theme` | Alpine, Cobalt, Dune, Ink | Alpine |
| `--title` | Up to 32 characters | Folder name |
| `-o` | SVG or standalone HTML | peaks.svg |

Add the exported file to your repository and embed it with `![Commit landscape](peaks.svg)`.

**Share the image.** A studio generated from a repository embeds the full list of commit timestamps so you can change the time range. Keep that HTML and the input text private if timing is sensitive. The SVG and PNG show the title, activity patterns and summary statistics. GitPeaks never needs author names, code, or commit messages.

## Reading the landscape

- The front ridge is the week of the newest committer timestamp reachable from HEAD. Weeks start Monday at 00:00 UTC. Merges count. Shallow clones only show available history.
- Moving left to right follows the hours of the week. Height uses log(1 + hourly commits), scaled to the busiest hour in view. Nearby peaks overlap. Deterministic texture gives the lines a rocky edge.
- Empty weeks draw flat lines. For a young project, try 13 weeks. The footer reports exact totals. Ties for busiest day go to the earliest date.

## Contributing

Edit `peaks.js` for the renderer or palettes and `studio.html` for the interface. Run `npm run demo` to rebuild both files in `docs/`, then `npm test`. For a new palette, include a sample screenshot in your pull request.
