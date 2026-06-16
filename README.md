# click

`click` is a static-first button gallery for designers and frontend engineers.
Button docs live in Prismic, while live previews render trusted local React
components mapped by `preview_component_key`.

## Stack

- Next.js App Router
- JavaScript
- Tailwind CSS
- GSAP
- Prismic

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

The app includes seed buttons so the gallery works before Prismic has published
content.

## Prismic Setup

The local Button content model has been created in `customtypes/button`.
To connect it to a Prismic repository:

```bash
npx prismic login --no-browser
npx prismic init --no-browser
npx prismic push
```

If your repository domain is not `click`, set the repository name locally:

```bash
NEXT_PUBLIC_PRISMIC_REPOSITORY_NAME=your-repo-domain
```

Published Prismic content is public for the MVP. No access token is required.

## Button Publishing Workflow

1. Add or update a local preview component in `src/components/buttons/preview-buttons.js`.
2. Add its key to `previewComponents`.
3. Create a Button document in Prismic.
4. Set `preview_component_key` to the local key, such as `magnetic-fill`.
5. Publish the document.

Unknown keys render a fallback preview while keeping the docs visible.

## Verification

```bash
npm run lint
npm run build
```
