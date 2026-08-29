# Put Huda's photos here

Drop your image files in this folder — for example:

```
photo-1.jpg
photo-2.jpg
photo-3.jpg
```

Then list them in `/data/gallery.json`, one entry per photo:

```json
{
  "src": "/images/gallery/photo-1.jpg",
  "alt": "Huda smiling",
  "caption": "Optional short caption"
}
```

`src` must match the file name exactly (case-sensitive). `caption` can be an
empty string if you don't want text under a photo. The gallery re-renders
automatically from this file — no component code needs to change.

Tip: export photos around 1200px on the long edge before adding them, so the
site stays fast to load.
