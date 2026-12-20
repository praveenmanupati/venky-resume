# Venkatesh Kulkarni — Resume Site

Resume website for Venkatesh Kulkarni, built with Vite, React and TypeScript. Live at https://venky-resume.vercel.app.

## Develop

```shell
npm install
npm run dev
```

## Update content

All resume content lives in `src/data/resume.ts`. The downloadable PDF is served from `public/Venkatesh_Kulkarni_Resume.pdf`; replace that file to update it.

## Deploy

The repository is connected to a Vercel project, so every push to `main` deploys to production automatically.

The site asks search engines not to index it, through the `robots` meta tag in `index.html` and the `X-Robots-Tag` header in `vercel.json`. Remove both to make it searchable.
