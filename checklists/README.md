# edgeless checklists (static)

Plain HTML. No build step, no database, nothing to run on the server.

## Put it on your site

Copy the whole `checklists/` folder into your existing site (for example next to your other pages),
then link to `checklists/` from your navigation. All links inside are relative, so it works at any path.
The header's "edgeless.technology" link points to `/`. Change it if your site root is elsewhere.

## Add a checklist

1. Copy `_template.html` to a new name, e.g. `new-checklist.html`.
2. Replace the title, intro, section titles, descriptions and items.
   To add an item, copy a `<li>` line and give its checkbox and label a new unique id.
3. Add a link to it in `index.html`.

## Notes

- Ticked boxes are remembered in each visitor's own browser. Delete the first block in `assets/site.js` if you don't want that.
- Printing a page (or Save as PDF) hides the background.
