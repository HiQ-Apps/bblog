# The Good Standard

The blog at https://blog.thegoodstandard.org. [Next.js](https://nextjs.org) builds the pages and [Sanity](https://www.sanity.io) is where the posts are written.

## See it on your computer

```bash
npm install
npm run dev
```

Then open http://localhost:3000. The place where you write is at http://localhost:3000/studio.

The posts you see are the real ones. Saving or publishing in the studio on your computer changes the live site's content too, because both read from the same Sanity project.

## Writing

The studio is part of the site, at `/studio`. Its left menu is titled **Write**:

- **All posts**, then the same posts sorted by how far along they are: **Ideas**, **Writing**, **Ready to publish**, **Published**. A post moves between these when you change its Stage. Posts from before Stage existed count as Published if they are published and as Writing if they are drafts.
- **By topic** lists posts under each topic they carry.
- **Socials**, **Links page** and **About page** each have one entry to fill in.

A post has three tabs: **Writing** (stage, format, title, opening line, main photo, body), **Details** (date, topics, rating, experience details, discount codes, sources, sponsor) and **Search and sharing**.

- **Preview**: open a post and choose the Preview tab, at the top right of the form, to see it as it will look on the site, on a desktop or a phone. It updates as you type and works before you publish.
- **Formats**: each post picks a layout in the Writing tab.
  - **Classic**: title, one wide photo, a column of text with the contents beside it.
  - **Photo essay**: edge-to-edge main photo; photos placed one after another sit side by side.
  - **Split cover**: tall main photo beside the title.
  - **Journal**: no main photo on the page, a large opening line, smaller photos.
  - **Guide**: the contents listed first, and the main headings numbered.
  - **Roundup**: for gift guides and lists. Write each entry as a smaller heading, then the product, then your notes, and entries that follow one another are set side by side.
  - **Feature**: the title on a green band with the main photo set into it.
- **Ratings** are out of 5 with one decimal, typed in the Details tab. They show as stars: 3.2 fills three stars and a fifth of the next.
- **Experience details** in the Details tab (verdict, what it was, where, price, how long, website) show as a "Good to know" table near the top of a post. For a facial, a sauna, a class, a retreat.
- **Good to know** can also be added anywhere in the body as a small table of your own rows.
- **Affiliate links**: tick "This is an affiliate or paid link" on the link, and it is marked for search engines.
- **Sponsored posts**: fill in "Sponsored by" and the post says so at the top.
- **Links** is the page for links worth keeping in one place: products you recommend, your shop, anything that stays useful. Add them under "Links page". Give one a photo and it shows as a picture tile; leave the photo out and it shows as a line of text. Shop, price, kind and a line about it are all optional.
- **About page**: add a photo and it appears beside the text. The text on the site stays as it is unless you write your own there.
- **Socials**: the accounts listed in the menu and footer.
- **Split into paragraphs**, above the Body, fixes text that was pasted in as one long block.

## Changing the look

- **Colours** are at the top of `src/app/globals.css`. `--deep` is the green of the footer, the Popular band, the menu and the Feature format; `--leaf` is the green of the stars. Change a value once and every place that uses it follows.
- **Fonts and page width** are chosen in `site.config.ts`, under `look`: a typeface for each of four jobs (the name, headlines, article text, and menus and buttons), whether the name is in capitals, and whether pages run the full width of the window or keep to a column. To compare, use the strip in the bottom corner of any page on your own computer. **Previous** and **Next** step through 44 ready-made looks; **Try a look** opens the full list and lets you pick each typeface yourself. It changes the look for you alone and nothing for visitors. To keep one, press **Copy the settings** and paste the lines over `look` in `site.config.ts`. The typefaces and ready-made looks are listed in `look.ts` and loaded in `src/lib/fonts.ts`; once you have settled, the unused ones can be deleted from both so visitors do not carry them.
- **Dates on the home page and the Blog page** are off. `datesOnCards` in `site.config.ts` turns them back on. An article always shows its own date.
- **Name, address, email, accounts and the kinds of link** are in `site.config.ts`.

## Where things are

- `site.config.ts`: the site's name, address and Sanity project.
- `sanity.config.ts`: the studio's menu. `studio/schema.ts`: every field you can fill in.
- `src/app/(site)/`: the pages readers see. `src/app/studio/` and `src/app/preview/`: the studio and what its Preview tab shows.
- `src/lib/article.ts` and `src/components/article/`: how a post is laid out. A new format is a new entry in `FORMATS` in the first, a header in `Article.tsx`, and a line in the Format list in `studio/schema.ts`.

## Setting up the live site

1. In https://www.sanity.io/manage, open the project, then **API > CORS origins**, and add `https://blog.thegoodstandard.org` with "Allow credentials" ticked. The studio on the live site needs this to sign you in. `http://localhost:3000` is already there.
2. These are set on the host, not in this folder, and are the same ones the site used before:
   - `AMAZON_ACCESS_KEY`, `AMAZON_SECRET_KEY` and `ASSOCIATE_TAG`, for looking up Amazon products.
   - `SANITY_WRITE_TOKEN` and `PRICE_UPDATE_SECRET`, for the price update. The price update tool in the studio asks for that secret when you run it.
   - `SANITY_STUDIO_READ_TOKEN` is optional.
