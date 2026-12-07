# Flock on a Quarter website

A plain website: HTML, CSS and one small JavaScript file. No build step, no installs.
Double-click `index.html` to see it on your computer.

The home page is a farm map. Each building links to a page:

| Building | Goes to |
|---|---|
| Farmhouse | `updates.html?area=house` (general farm news) |
| Goat Pen | `updates.html?area=goats` |
| Chicken Coop | `updates.html?area=chickens` |
| Turkey Run | `updates.html?area=turkey` |
| Farm Stand | `shop.html` |
| Projects sign | `projects.html` |

`updates.html` with no `?area=` shows every post (the "All Updates" page).

## 1. Add a farm update post

Do these steps one at a time.

1. Open the `posts` folder. Copy the file `_template.html` and paste it in the same folder.
2. Rename the copy. Use lowercase words and dashes, for example `new-baby-goat.html`.
3. Open your new file in a text editor (Notepad is fine).
4. Replace `POST TITLE GOES HERE` with your title. Do the same in the `<title>` line at the very top of the file.
5. Replace `AREA NAME` with one of: `Farmhouse`, `Goat Pen`, `Chicken Coop` or `Turkey Run`. Replace `Month Day, Year` with the date.
6. Replace the two sample paragraphs with your own words. Keep each paragraph inside `<p>` and `</p>`.
7. Photo (optional): put your picture file in `assets/img/`. Replace the grey `photo-spot` box with `<img src="../assets/img/your-photo.jpg" alt="Describe the photo">`. Delete the grey box if you have no photo.
8. Save the file.
9. Open `updates.html` in the text editor. Find the line `<!-- POSTS START`.
10. Copy one whole `<li data-area="...">` ... `</li>` block (any sample one) and paste it right under the `POSTS START` line, so the newest post is first.
11. In the pasted block, change four things: the `data-area` word (`house`, `goats`, `chickens` or `turkey`), the post file name in both links (`posts/new-baby-goat.html`), the title, and the short summary. Also change the area label and date in the `post-meta` line.
12. Save, then open `updates.html` in your browser to check it. Click the area buttons at the top to confirm your post shows up under the right area.
13. To remove a sample post, delete its `<li>` block from `updates.html` and delete its file in `posts/`.

The `data-area` word is what files the post under a building. Use exactly one of: `house`, `goats`, `chickens`, `turkey`.

## 2. Swap a placeholder button for a real link later

Placeholder buttons look dashed and say "Coming soon" or "Donate (coming soon)". `PLACEHOLDERS.md` lists every one.

1. Open the page in a text editor (for example `shop.html`).
2. Find the button. Above it is a comment starting `<!-- PLACEHOLDER:`.
3. Change `href="#"` to your real link, for example `href="https://example.com/your-item"`.
4. Delete `data-placeholder` and `aria-disabled="true"` from that same line.
5. Change `class="btn placeholder"` to `class="btn"`.
6. Change the button words, for example from `Coming soon` to `Buy now`.
7. Delete the `<!-- PLACEHOLDER ... -->` comment line.
8. Save and open the page in your browser to test the link.

Also look for the yellow "Examples only" notes and the "Example item", "Example project" and "EXAMPLE POST" labels. Delete them when the content is real.

## 3. Move to other hosting

1. Make sure you are happy with the site.
2. Copy the whole folder that contains `index.html` (this folder).
3. Upload the folder contents to any web host so that `index.html` is at the top level. Done. All links are relative, so it works on a GitHub Pages repo, a paid host, or a subfolder with no changes.

## Other notes

- Colors are at the top of `assets/css/style.css` (sampled from the logo).
- The logo is in `assets/img/`: `logo.jpg` is your original file. `logo-600.jpg` and `logo-200.jpg` are smaller copies. The small round icon (favicon) files are in the same folder.
- Only "Flock on a Quarter" and "Caledonia, IL" are shown. Do not add a street address, phone number or personal names unless you want them public.
- The farm map is drawn in `index.html` (an inline `<svg>`). Each building is an `<a href="...">` link.
