# Daily Bread

A one-page site for Sam Podgoreanu's MEJO 121 digital story on Chef Alan Wren, the chef at
UNC's Beta Upsilon Chi house. It opens with a summary, presents two of the E3 infographics
(the timeline and the BYX house) and a pull quote, then the interview film embedded from
YouTube, a short bio and a list of sources.

Live at https://sampod1.github.io/daily-bread/

## View it locally

Double-click `index.html`, or run the local server:

```bash
python3 tools/serve.py
```

Then open http://localhost:4173.

## What's here

| Path | What it is |
| --- | --- |
| `index.html`, `styles.css`, `script.js` | The site. No build step, no dependencies. |
| `assets/graphic-1-1280.jpg`, `assets/graphic-4-1280.jpg` | E3 graphics 1 and 4 at 1280 × 800, 72 dpi. File numbers match the E3 originals. |
| `assets/sam.jpg` | Bio photo: square 800 px crop of `IMG_8657.jpeg`, metadata removed. |
| `tools/serve.py` | A small local server for previewing the site. |

The film is embedded from YouTube (https://youtu.be/a62DpYF3wx8), not stored in this
repository. The original PNGs and the 4K master stay in the parent project folder.

## Notes

- Fonts (Gloock and Instrument Sans) load from Google Fonts. Offline, the page falls
  back to Georgia and Helvetica.
- Graphics are resized from the E3 PNGs with:

```bash
sips -s format jpeg -s formatOptions 80 -Z 1280 "../E3/1 - Chef Alan Timeline.png" --out assets/graphic-1-1280.jpg
```
