# 🏢 HyCalc 🏠

## Hybrid workplace calculator.

 - Track your remote vs on-site ratio.
 - Works in browser or as a PWA desktop app.
 - All progress and config settings are saved locally in browser, no back-end needed.
 - Keyboard and screen reader support

![alt text](https://github.com/A-A-Z/hycalc/raw/main/src/common/screenshot1.png "HyCalc screenshot")

## Live version

Try now live on [GitHub pages](https://a-a-z.github.io/hycalc/).

## Techstack

- TypeScript
- Vite
- React
- CLSX
- usehooks-ts
- React-icons/Font Awesome
- Vitest
- React Testing Library

## Running locally

We recommend Node.js 26 to match GitHub Actions. After cloning the repository, run `npm ci` in the project directory to install the versions pinned in `package-lock.json`.

### Development commands

- `npm run dev` starts the Vite development server.
- `npm run build` checks TypeScript and builds the production app.
- `npm run lint` checks the code with ESLint.
- `npm run preview` serves the production build locally.
- `npm run test` opens the Vitest UI with coverage enabled.
- `npx vitest run` runs the tests once, as GitHub Actions does on pull requests.

## Roadmap

(Not in order, no promises)

- [ ] Summery panel
- [ ] Tooltips
- [ ] Select/toggle modes
- [ ] Language
- [ ] Light theme
- [ ] Config state colours/names/icons
- [ ] Mobile support
- [ ] Multi-select
- [ ] Stickers
- [x] Import/export
- [x] Plan mode
- [x] Month select/stats
- [x] Hide/show days of the week

## License

This project is licensed under the GNU General Public License v3.0 - see the [LICENSE](LICENSE) file for details.
