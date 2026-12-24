# Documentation project instructions

## About this project

- This is the documentation site for Qpon, a self-hosted coupon platform, built on [Mintlify](https://mintlify.com)
- Pages are MDX files with YAML frontmatter
- Configuration lives in `docs.json`
- Endpoint pages are generated from `openapi.json`. Do not write MDX pages for endpoints
- Copy response examples in `openapi.json` from a running API. Do not invent them
- The code in `../api`, `../frontend` and `../lib/client` is the source of truth. Check behaviour there before you document it

## Terminology

- **Organization**: one business. All data belongs to an organization
- **User**: a team member who uses the dashboard. Roles are super admin, admin, editor, viewer and regular
- **Customer**: a person who redeems coupon codes. Do not call a customer a "user"
- **Item**: a product or plan
- **Coupon**: the discount rule. **Coupon code**: the text that a customer types. Do not mix these two
- **Campaign**: a group of coupon codes. Its **budget** is a total discount amount, not a number of redemptions
- **Offer**: a coupon code that a customer can use for an item now
- **Redemption**: the record that a customer used a code

## Style preferences

- Use active voice and second person ("you")
- Keep sentences concise, with one idea per sentence
- Use sentence case for headings
- Bold for UI elements: Click **Settings**
- Code formatting for file names, commands, paths, and code references

## Content boundaries

- Document behaviour that exists in the code, not planned features
- Do not include real secrets, keys, or customer data in examples
