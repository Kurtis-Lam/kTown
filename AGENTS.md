# Instructions for AI assistants working on kTown

Do these in every change, without being asked:

1. Compare your result with the files you were given and work out what actually changed.
2. Raise the number in `VERSION.txt` (format `x.y.z`): patch for fixes, minor for new features, major for breaking changes.
3. Add a matching `## x.y.z` section at the top of `CHANGELOG.md` with short, user-facing bullet points. It becomes the GitHub release notes.
4. If anything in `public/krevisiontown/js/` changed, run `npm run check` and fix any failures. The release is not published if it fails.
5. Never commit API keys, credentials or `.env` files.
6. Include `VERSION.txt` and `CHANGELOG.md` in the files you return and in the git commands.
7. Pushing to `main` or `master` deploys the live site to Firebase (hosting and Firestore rules) and Vercel through `.github/workflows/deploy.yml`. Only give push commands for changes that are ready to go live.