# Qpon documentation

The source of the [Qpon documentation site](https://org-quicko-qpon.mintlify.site), built with [Mintlify](https://mintlify.com). Pages are MDX files, and navigation and theme are set in `docs.json`. Mintlify deploys this directory when a change reaches `main`.

## Structure

```text
docs/
├── index.mdx, quickstart.mdx, deployment.mdx
├── concepts/          # Organizations, coupons, campaigns, coupon codes, offers
├── guides/            # Authentication, customers and items, redemption, reports
├── sdk/               # TypeScript client
├── api-reference/     # API overview and authentication
├── openapi.json       # Source of every API endpoint page
└── docs.json
```

A new page appears in the site only after you add it to `navigation` in `docs.json`.

Mintlify makes the endpoint pages from `openapi.json`. When an endpoint changes, edit `openapi.json`. For a new endpoint, also set its page address in `x-mint.href` and add its method and path to `navigation`. The TypeScript client in `lib/client` is generated from the same file.

## Preview locally

Install the [Mintlify CLI](https://www.npmjs.com/package/mint):

```bash
npm i -g mint
```

Run it from this directory. The `--port` option avoids the default port of the Qpon API, 3000.

```bash
mint dev --port 3333
```

Before you open a pull request:

```bash
mint validate
mint broken-links
```
