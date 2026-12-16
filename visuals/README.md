# Lesson scenes (المشاهد)

Animated scenes that follow a lesson's video. One lesson = two files here, named by its YouTube id:

- `<video id>.html`: the page (inline `<style>` is fine; no inline `<script>`, the site's security policy blocks it)
- `<video id>.js`: its script, loaded as `<script src="/visuals/<video id>.js"></script>`

## Adding a lesson
Drop the two files in this folder and push. That's all: `tools/build_site.py` finds them, publishes the page at
`/visuals/<video id>/`, and adds the id to the catalog, so that lesson gets a «بالمشاهد» button in its row and an
«المشاهد» button in the player. The build prints a line for any file it skips (missing `.js`, the page not loading
`/visuals/<id>.js`, or an id that isn't a lesson in the catalog).

Check before pushing: `python3 -I tools/build_site.py && cd _site && python3 -m http.server`, open
http://localhost:8000/visuals/<video id>/ (plays on its own) and the lesson's book page (plays with the video).

## What a scenes page must do (the first one, `2XOMEOolHGQ`, is the template)
- `?embed`: hide the title and scene list, start paused, and fit the stage in the frame's height
  (the page's own value is fine; `kit.css` sets the one used in the player).
- The build adds `visuals/kit.css` and `visuals/kit.js` to every scenes page: inside the player it tightens the layout,
  hides the page's play button (the bar has one), and turns a swipe on the stage into a press of `#next` / `#prev`. So a
  page needs `#stage`, `#next` and `#prev`, and nothing else for this.
- Each scene is written `{t:'title',c:seconds,…}`, title first, then its start time in the video. The build reads these
  pairs to make the lesson's scene list (chapters under the lesson's row, marks on the seek bar, the scene name in the
  player), so keep that shape.
- Sync, same origin only. The player sends `{source:'lesson-player', type:'sync', t, playing, rate}` on every state
  change, every second while playing, and after any seek; the page shows the scene whose `c` ≤ `t`. The page may send
  `{source:'lesson-scenes', type:'ready'|'play'|'pause'|'seek', t?}` and the player answers with a `sync`.

## Older iPhones
Sizes in `cqw` (container units) are fine to use: the build rewrites them and adds `visuals/kit.js`, so they also work on
iOS 15 and earlier (iPhone 7 and older), which have no container units and would otherwise show a blank stage. The build also runs each scenes script inside a
function, because Safari 15 loses a block's `const` values in functions declared in that block.

## Timing
Scene times come from the transcript. If every scene is early or late by the same amount, add or take away that many
seconds from each `c:`. Open the video at a scene's time (`https://youtu.be/<id>?t=<c>`) to check two or three.
