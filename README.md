# Climate overview card

Home Assistant dashboard card for many temperature and humidity sensors at once, with each one's reading, which way it
is going and its last 24 hours, and a comfort range that marks the rooms that are too warm, too cold, too dry or too
humid.

[![GitHub Release][releases-shield]][releases] [![GitHub Release Date][release-date-shield]][releases] [![Downloads][downloads-shield]][releases] [![Marketplace][marketplace-shield]][marketplace] [![License][license-shield]](LICENSE)

<p>
<img src="https://raw.githubusercontent.com/jesmak/climate-overview-card/main/docs/images/rows-light.png#gh-light-mode-only" width="400" alt="Seven rooms as rows, each with its name, the last 24 hours' lowest and highest temperature, a curve of its temperature and humidity, the temperature with a trend arrow and the humidity. The living room shows its heat pump heating to 21.5 °C, the bedroom a low battery, the cold bathroom is tinted blue and the warm toilet red, the header counts two rooms outside their range, and a wine cellar and the yard sit in a group of their own">
<img src="https://raw.githubusercontent.com/jesmak/climate-overview-card/main/docs/images/rows-dark.png#gh-dark-mode-only" width="400" alt="Seven rooms as rows, each with its name, the last 24 hours' lowest and highest temperature, a curve of its temperature and humidity, the temperature with a trend arrow and the humidity. The living room shows its heat pump heating to 21.5 °C, the bedroom a low battery, the cold bathroom is tinted blue and the warm toilet red, the header counts two rooms outside their range, and a wine cellar and the yard sit in a group of their own">
<img src="https://raw.githubusercontent.com/jesmak/climate-overview-card/main/docs/images/tiles-light.png#gh-light-mode-only" width="400" alt="Six rooms as tiles in two columns, each with a large temperature, a trend arrow, the humidity, the day's lowest and highest and a curve with its scale along its bottom, the cold bathroom's tinted blue and showing the morning's shower">
<img src="https://raw.githubusercontent.com/jesmak/climate-overview-card/main/docs/images/tiles-dark.png#gh-dark-mode-only" width="400" alt="Six rooms as tiles in two columns, each with a large temperature, a trend arrow, the humidity, the day's lowest and highest and a curve with its scale along its bottom, the cold bathroom's tinted blue and showing the morning's shower">
</p>

## What is it?

A card for the temperature sensors around a home, or a cabin, a greenhouse or anywhere else with more than a couple of
them. Instead of a graph card or two per room, it shows every sensor in one card and answers at a glance which room is
colder than it should be, which is warming up, and where the humidity has climbed.

Each sensor is an item of its own, so a room, a fridge, a cellar and the yard all fit in the same card, each with the
comfort range that makes sense for it, or none. The editor fills the items in from your areas, and you can add, remove
and reorder them.

## Installation

### With the Marketplace

1. Open Settings › Marketplace, choose Add from link and paste `https://github.com/jesmak/climate-overview-card`
2. Open Climate overview card in the Marketplace and choose Install
3. Refresh your browser

### Manual

1. Take `dist/climate-overview-card.js` from the source code of the [latest release][releases] and copy it to the
   `config/www` folder of your Home Assistant installation
2. In Home Assistant settings, open dashboards, click the three dots at the top right and open resources
3. Add a new resource with the path `/local/climate-overview-card.js` and type JavaScript
4. Refresh your browser

## Options

Every option is in the visual editor, except `rows` and `height`, which are set in YAML.

| Name                | Type    | Description                                                                                                       | Default                                          |
| ------------------- | ------- | ----------------------------------------------------------------------------------------------------------------- | ------------------------------------------------ |
| `items`             | list    | The sensors, each as in the table below                                                                           |                                                  |
| `layout`            | string  | `rows`, `tiles`, `compact` or `line`, see [Layouts](#layouts)                                                     | `rows`                                           |
| `title`             | string  | The card's title. A space hides it. With no title, no icon and no count the whole header goes                     | Climate                                          |
| `icon`              | string  | An icon before the title, and the line's icon                                                                     | none, in the line `mdi:home-thermometer-outline` |
| `columns`           | number  | The tiles' columns, 1 to 6, or `auto` for as many as fit. Only for `tiles`                                        | `auto`                                           |
| `trend`             | boolean | A trend arrow after the temperature                                                                               | `true`                                           |
| `trend_threshold`   | number  | How much the temperature must change in an hour before the arrow shows it rising or falling, in the sensor's unit | 0.2 (°C), 0.4 (°F)                               |
| `min_max`           | boolean | The last 24 hours' lowest and highest temperature, in rows and tiles                                              | `true`                                           |
| `graph`             | boolean | The curve of the last 24 hours, in rows and tiles                                                                 | `true`                                           |
| `humidity_graph`    | boolean | The humidity's curve behind the temperature's                                                                     | `true`                                           |
| `chart_rows`        | number  | The height of a tile's curve in rows of a sections view, 0.5, 1, 2 or 3. At 0.5 it has no scale                   | 1                                                |
| `thermostat`        | boolean | An item's thermostat, where it has one                                                                            | `true`                                           |
| `battery`           | boolean | A warning on an item whose sensor's battery is low                                                                | `true`                                           |
| `battery_threshold` | number  | The battery level, in percent, below which the warning shows                                                      | 20                                               |
| `comfort`           | boolean | Whether the items are held to a comfort range                                                                     | `true`                                           |
| `temperature_min`   | number  | The lowest comfortable temperature, in the sensors' unit                                                          | 19 (°C), 66 (°F)                                 |
| `temperature_max`   | number  | The highest comfortable temperature                                                                               | 23 (°C), 73 (°F)                                 |
| `humidity_min`      | number  | The lowest comfortable humidity, in percent                                                                       | 30                                               |
| `humidity_max`      | number  | The highest comfortable humidity, in percent                                                                      | 60                                               |
| `summary`           | boolean | How many items are outside their comfort range, next to the title                                                 | `true`                                           |
| `tap_action`        | object  | What tapping an item does, as for Home Assistant's own cards, on the item's temperature sensor                    | `action: more-info`                              |
| `hold_action`       | object  | What holding an item does                                                                                         | none                                             |
| `double_tap_action` | object  | What a double tap on an item does                                                                                 | none                                             |

### Options set in YAML only

| Name     | Type   | Description                                                                                                   | Default                             |
| -------- | ------ | ------------------------------------------------------------------------------------------------------------- | ----------------------------------- |
| `rows`   | number | The card's height in rows of a sections view, where there is no layout tab, such as a masonry view or a stack | by its content, see [Sizes](#sizes) |
| `height` | number | The card's height in pixels, for a dashboard fitted by the pixel such as a kiosk. Not in the line layout      |                                     |

### Items

Each item of `items`:

| Name              | Type   | Description                                                                                                        | Default                     |
| ----------------- | ------ | ------------------------------------------------------------------------------------------------------------------ | --------------------------- |
| `temperature`     | string | The temperature sensor                                                                                             | required                    |
| `humidity`        | string | The humidity sensor                                                                                                |                             |
| `name`            | string | The item's name                                                                                                    | The sensor's area or device |
| `climate`         | string | A thermostat or heat pump, whose mode and target are shown with the item                                           |                             |
| `group`           | string | Items with the same group are shown under its name, after the items with none                                      |                             |
| `comfort`         | string | `card` holds the item to the card's comfort range, `own` to its own, and `none` to none                            | `card`                      |
| `temperature_min` | number | With `comfort: own`, the item's own lowest comfortable temperature. Each of the four bounds left out is the card's |                             |
| `temperature_max` | number | With `comfort: own`, the item's own highest comfortable temperature                                                |                             |
| `humidity_min`    | number | With `comfort: own`, the item's own lowest comfortable humidity                                                    |                             |
| `humidity_max`    | number | With `comfort: own`, the item's own highest comfortable humidity                                                   |                             |

An item without a name is named after its sensor's area, or after the sensor's device when another unnamed item is in
the same area. A name of a single space hides it, as on a card whose title already says what its one item is. When
every item's name is blank, tiles leave out the name line, which keeps the card lower.

## Layouts

`rows` lists the items one under another, `tiles` gives each a tile with a larger curve, and `compact` shows just the
readings, as many items to a line as fit.

<p>
<img src="https://raw.githubusercontent.com/jesmak/climate-overview-card/main/docs/images/compact-light.png#gh-light-mode-only" width="450" alt="The same home in the compact layout, three items to a line, each with its name, temperature, trend arrow and humidity, the cold bathroom tinted blue and the warm toilet red">
<img src="https://raw.githubusercontent.com/jesmak/climate-overview-card/main/docs/images/compact-dark.png#gh-dark-mode-only" width="450" alt="The same home in the compact layout, three items to a line, each with its name, temperature, trend arrow and humidity, the cold bathroom tinted blue and the warm toilet red">
</p>

`line` is one row with the title and the items outside their comfort range, or only how many are too cold, too warm or
off by their humidity where the names don't fit. Pointing at them shows what is wrong with each and the limit it has
passed, and a click or a tap keeps that open. With every item within its range the icon is green and the line shows the
range their temperatures are in. With the title hidden, the line says in its place how many items are outside their range, or that all are within it.
A tap anywhere else on the line opens the whole card in rows.

<p>
<img src="https://raw.githubusercontent.com/jesmak/climate-overview-card/main/docs/images/line-light.png#gh-light-mode-only" width="450" alt="The line layout, the title Home and after it the bathroom's 18.2° in blue and the toilet's 24.0° in red">
<img src="https://raw.githubusercontent.com/jesmak/climate-overview-card/main/docs/images/line-dark.png#gh-dark-mode-only" width="450" alt="The line layout, the title Home and after it the bathroom's 18.2° in blue and the toilet's 24.0° in red">
</p>

## What it shows

Each item shows its temperature, and its humidity when it has a humidity sensor. In rows and tiles it also shows a curve
of the last 24 hours, with the humidity's behind the temperature's, each scaled to its own values. A curve spans at least
5 °C (9 °F) or 25 % from bottom to top, so a change of a few tenths stays small on it, and the humidity's stays
between 0 and 100 %. A tile's curve shows its scale, the temperature's top and bottom on the left and the humidity's on
the right, unless `chart_rows` is 0.5. Pointing at a curve with a mouse shows the time there with the temperature and
humidity, a line down the curve and a dot on each line.

With them come the last 24 hours' lowest and highest temperature and the thermostat's target, with an icon for its mode
that is coloured while it heats or cools.

Tapping an item opens its temperature sensor's details, or does what `tap_action` says. Tapping the humidity or the
thermostat opens that one's own details. A sensor Home Assistant doesn't have keeps its place in the card and says so.

The trend arrow compares the temperature now with an hour ago. It points up in orange when the temperature has risen by
more than `trend_threshold`, down in blue when it has fallen by more, and straight ahead when it has held.

The battery warning comes from the battery sensor on the temperature sensor's own device, so it needs no setting of its
own. A sensor without a battery, such as a wired one, never shows it.

### The comfort range

An item outside its comfort range is tinted red when it is too warm, blue when it is too cold, and amber when only its
humidity is outside. A temperature that is out is coloured like the tint, and a humidity that is out is amber. The header
counts the items that are out, or says that all of them are within their range. A fridge, a cellar or a cabin kept just
above freezing gets a range of its own, and the yard none.

### Colours

The card takes its colours from the theme. A theme or card-mod can set them on the card:

| Variable           | What it colours                                    | Default               |
| ------------------ | -------------------------------------------------- | --------------------- |
| `--co-warm`        | Too warm, and a low battery                        | `--error-color`       |
| `--co-cold`        | Too cold                                           | `--blue-color`        |
| `--co-humid`       | Humidity outside the range, and the header's count | `--warning-color`     |
| `--co-ok`          | Every item within its range                        | `--success-color`     |
| `--co-rise`        | A rising arrow, and a thermostat heating           | `--deep-orange-color` |
| `--co-fall`        | A falling arrow, and a thermostat cooling          | `--blue-color`        |
| `--co-temperature` | The temperature's curve                            | `--orange-color`      |
| `--co-humidity`    | The humidity's curve                               | `--blue-color`        |

### History

The curves, the lowest and the highest come from the recorder's 5-minute statistics, which Home Assistant keeps for
every sensor with a state class. A sensor without one is drawn from its plain history instead. The
card fetches them again every five minutes.

## Sizes

The card takes a whole section. Tiles, compact and the line can be narrowed to half of one in the layout tab. The layout
follows the card's own width. Under 400 pixels its padding narrows, and rows put the humidity under the temperature.
In rows the names take the room the longest one needs, and the curves the rest, up to 180 pixels. Tiles take as many columns as fit, at least 132 pixels each, unless `columns` sets them. With fewer tiles than fit, they
share the whole width. When every tile has room to spare for its humidity, lowest and highest and thermostat beside its
temperature, they go on the temperature's line.

Its height is in whole rows of a sections view, from the layout tab, or from `rows` where there is none. Without either
the card takes the whole rows its items need. The items grow alike to fill them, rows and compact by their padding and
tiles by their curve, so the room left over never gathers in one place. A card a few pixels over a whole row keeps to
the row under it, its items a little tighter. A `height` in pixels holds the card to that height instead, wherever the
layout tab doesn't set its rows. Outside a sections view, with neither `rows` nor `height`, the card is as tall as its
content.

Held to a height, the header stays in view and the items scroll under it when they need more room than there is. The card
is never held lower than its header and one item need, and the layout tab allows no fewer rows than that. That is 2 rows
for `rows` and 3 for `compact`. For `tiles` it depends on what the tiles show and on `chart_rows`, 4 rows with a
humidity, the lowest and highest and a curve of one row. The line is always 1 row.

## Examples

### A home and its sauna

```yaml
type: custom:climate-overview-card
title: Home
items:
  - temperature: sensor.living_room_temperature
    humidity: sensor.living_room_humidity
    climate: climate.living_room_heat_pump
  - temperature: sensor.bedroom_temperature
    humidity: sensor.bedroom_humidity
  - temperature: sensor.sauna_temperature
    comfort: none
```

### A cabin kept above freezing in winter

```yaml
type: custom:climate-overview-card
title: Cabin
items:
  - temperature: sensor.cabin_outdoor_temperature
    humidity: sensor.cabin_outdoor_humidity
    name: Outside
    comfort: none
  - temperature: sensor.cabin_indoor_temperature
    humidity: sensor.cabin_indoor_humidity
    name: Cabin
    comfort: own
    temperature_min: 5
    temperature_max: 25
    humidity_max: 75
```

### Tiles in three columns, without the comfort range

```yaml
type: custom:climate-overview-card
layout: tiles
columns: 3
comfort: false
items:
  - temperature: sensor.greenhouse_temperature
    humidity: sensor.greenhouse_humidity
  - temperature: sensor.garage_temperature
  - temperature: sensor.attic_temperature
```

### One line that opens the whole card

```yaml
type: custom:climate-overview-card
layout: line
title: Home
items:
  - temperature: sensor.living_room_temperature
    humidity: sensor.living_room_humidity
  - temperature: sensor.bedroom_temperature
    humidity: sensor.bedroom_humidity
```

## Upgrading from 1.x

A card with `height_mode`, `max_height`, `row_step` or `scroll_indicator` shows an error that names them until they are
removed. A card held by `height_mode: fixed` keeps its `height`, or better, gets its rows from the layout tab, or from
`rows` where there is none. Nothing replaces `max_height`. In a sections view the card always ends on whole rows, and a
list that scrolls shows a thin scrollbar with fading edges.

A tile's curve has its scale at every height, and `chart_rows: 0.5` gives a lower curve without one. The layout tab no
longer lets a card in rows be narrower than a section.

The items, the comfort ranges and the other options carry over as they are.

## Translating

The card's texts are in `src/localize/languages/`, one JSON file per language, named by its language code. English
and Finnish are there. To add a language, copy `en.json`, translate its texts and open a pull request. A file may name
a region, such as `pt-br.json`. It is used for `pt-BR`, falling back to a file for the language alone (`pt.json`), and
then to English.

## Development

Requires Node 22.13 or newer.

```
npm install
npm run check
```

`npm run check` typechecks, lints, checks formatting, runs the tests and builds `dist/climate-overview-card.js`, which
is the file the Marketplace installs and is committed to the repository.

| Path                           | What it contains                                                                                          |
| ------------------------------ | --------------------------------------------------------------------------------------------------------- |
| `src/climate-overview-card.ts` | The card itself                                                                                           |
| `src/editor.ts`                | The visual editor                                                                                         |
| `src/config.ts`                | The editor's defaults, and the tidying that leaves them out of the configuration it writes                |
| `src/items.ts`                 | The items, their names, comfort ranges and batteries, the curves, the trend and the filling in from areas |
| `src/size.ts`                  | The card's least rows, its columns, and sharing the room its rows leave over                              |
| `src/styles.ts`                | The card's styles                                                                                         |
| `src/format.ts`                | Numbers in the viewer's language                                                                          |
| `src/list-size.ts`             | The card's height on the rows of a sections view, shared with the author's other cards                    |
| `src/actions.ts`               | Tap, hold and double tap, shared with the author's other cards                                            |
| `src/look.ts`                  | The look shared with the author's other cards                                                             |
| `src/editor-parts.ts`          | The editor's parts shared with the author's other cards                                                   |
| `src/fade.ts`                  | The faded edges of a list that scrolls, shared with the author's other cards                              |
| `src/localize/languages/`      | The card's texts, one JSON file per language                                                              |
| `scripts/screenshots.mjs`      | Writes `docs/screenshots.json`, the made-up data the README's screenshots are taken from                  |
| `tests/`                       | Tests, run with vitest                                                                                    |

## Contributing

Pull requests are welcome. Open them against the `dev` branch, where the work for the next release is collected.
`main` holds the latest release and moves only when a new one is made, so this README always describes the released
version.

## Support

Hey dude! Help me out for a couple of :beers: or a :coffee:!

[![coffee](https://www.buymeacoffee.com/assets/img/custom_images/black_img.png)](https://www.buymeacoffee.com/jesmak)

## License

MIT, see [LICENSE](LICENSE).

[releases-shield]: https://img.shields.io/github/release/jesmak/climate-overview-card.svg?style=for-the-badge
[release-date-shield]: https://img.shields.io/github/release-date/jesmak/climate-overview-card?style=for-the-badge
[releases]: https://github.com/jesmak/climate-overview-card/releases
[downloads-shield]: https://img.shields.io/github/downloads/jesmak/climate-overview-card/total.svg?style=for-the-badge
[marketplace-shield]: https://img.shields.io/badge/Marketplace-Custom-orange.svg?style=for-the-badge
[marketplace]: https://my.home-assistant.io/redirect/marketplace_repository/?owner=jesmak&repository=climate-overview-card&category=plugin
[license-shield]: https://img.shields.io/github/license/jesmak/climate-overview-card.svg?style=for-the-badge
