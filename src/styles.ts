import { css } from "lit";

import { fadeStyles } from "./fade";
import { lookDialog, lookHeader, lookLine, lookMessage, lookPlot, lookScroll, lookTip } from "./look";

export const styles = [
    lookHeader,
    lookScroll,
    lookPlot,
    lookTip,
    lookLine,
    lookMessage,
    lookDialog,
    fadeStyles,
    css`
        :host {
            --co-warm: var(--error-color, #db4437);
            --co-cold: var(--blue-color, #2196f3);
            --co-humid: var(--warning-color, #ffa600);
            --co-ok: var(--success-color, #43a047);
            --co-rise: var(--deep-orange-color, #ff6f22);
            --co-fall: var(--blue-color, #2196f3);
            --co-temperature: var(--orange-color, #ff9800);
            --co-humidity: var(--blue-color, #2196f3);
            --co-item: color-mix(in srgb, var(--secondary-text-color) 6%, transparent);
            /* What each line of items grows by to fill the card's rows: a row's or a chip's padding, or a tile's curve. */
            --co-line-share: 0px;
        }

        ha-card {
            position: relative;
            display: flex;
            flex-direction: column;
            gap: 8px;
            padding: 16px;
            box-sizing: border-box;
            transition: none;
        }

        ha-card.narrow {
            padding: 12px;
            --look-pad: 12px;
        }

        button {
            font: inherit;
            color: inherit;
            background: none;
            border: 0;
            margin: 0;
            padding: 0;
            cursor: pointer;
            text-align: inherit;
        }

        small {
            color: var(--secondary-text-color);
            font-weight: 400;
            margin-inline-start: 2px;
        }

        /* Flex and without a line height, or the icon's line box sets it below its text's centre. */
        ha-icon {
            --mdc-icon-size: 16px;
            display: inline-flex;
            flex: none;
            line-height: 0;
        }

        .look-disc ha-icon {
            --mdc-icon-size: 20px;
        }

        .look-message ha-icon {
            --mdc-icon-size: inherit;
        }

        .pill {
            flex: none;
            padding: 0 8px;
            border-radius: 999px;
            font-size: 12px;
            line-height: 18px;
            white-space: nowrap;
            color: var(--co-state);
            background: color-mix(in srgb, var(--co-state) 15%, transparent);
        }

        /* A tick, as high as the words it stands for. */
        .pill ha-icon {
            --mdc-icon-size: 14px;
            display: flex;
            height: 18px;
            align-items: center;
        }

        .pill.off {
            --co-state: var(--co-humid);
        }

        .pill.ok {
            --co-state: var(--co-ok);
        }

        /* ---- The list ---- */

        /* The lit area of a row reaches 4 px past its text, so a list that clips reaches as far at its start too. */
        .list {
            margin-inline-start: -4px;
            padding-inline-start: 4px;
        }

        ha-card.scrolls .list {
            flex: 1 1 auto;
            min-height: 0;
        }

        ha-card.follows .list {
            overflow: visible;
        }

        .groups {
            display: flex;
            flex-direction: column;
            gap: 10px;
        }

        .panel {
            padding: 8px;
            border-radius: 10px;
            background: var(--co-item);
        }

        .group {
            margin-bottom: 4px;
            font-size: 14px;
            line-height: 20px;
            font-weight: 600;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
        }

        /* With no items, the text that says so is in the middle of what the header leaves. */
        .list.empty {
            flex: 1 1 auto;
            display: flex;
            flex-direction: column;
            justify-content: center;
        }

        /* ---- An item ---- */

        .item {
            position: relative;
            isolation: isolate;
            box-sizing: border-box;
            min-width: 0;
        }

        .item.opens {
            cursor: pointer;
        }

        .item.warm {
            --co-status: var(--co-warm);
        }

        .item.cold {
            --co-status: var(--co-cold);
        }

        .item.humid {
            --co-status: var(--co-humid);
        }

        /* An item's ground, under its texts: its tint, its hover and its focus ring. */
        .cover {
            position: absolute;
            z-index: -1;
            inset: 0;
            border-radius: inherit;
            cursor: inherit;
        }

        .item:is(.warm, .cold, .humid) .cover {
            background: color-mix(in srgb, var(--co-status) 14%, transparent);
        }

        .cover:focus-visible {
            outline: 2px solid var(--primary-color);
            outline-offset: -2px;
        }

        .name {
            display: flex;
            align-items: center;
            gap: 4px;
            min-width: 0;
        }

        .n {
            min-width: 0;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
        }

        /* Taller than a small name's line, so it takes no height of its own. */
        .battery {
            color: var(--co-warm);
            margin-block: -2px;
        }

        .t {
            font-weight: 500;
            white-space: nowrap;
        }

        .t.warm {
            color: var(--co-warm);
        }

        .t.cold {
            color: var(--co-cold);
        }

        .arrow {
            color: var(--secondary-text-color);
        }

        .arrow.up {
            color: var(--co-rise);
        }

        .arrow.down {
            color: var(--co-fall);
        }

        /* A humidity or a thermostat, a button of its own in the item, its room to tap reaching past its text. */
        .part {
            position: relative;
            display: inline-flex;
            align-items: center;
            color: var(--secondary-text-color);
            white-space: nowrap;
        }

        .part::after {
            content: "";
            position: absolute;
            inset: -4px -5px;
        }

        .part:focus-visible {
            outline: 2px solid var(--primary-color);
            outline-offset: 1px;
            border-radius: 4px;
        }

        .part.off {
            color: var(--co-humid);
        }

        .thermo {
            gap: 2px;
        }

        .thermo ha-icon {
            --mdc-icon-size: 13px;
        }

        .thermo .heating {
            color: var(--co-rise);
        }

        .thermo .cooling {
            color: var(--co-fall);
        }

        .sub {
            display: flex;
            align-items: center;
            gap: 4px;
            min-width: 0;
            max-width: 100%;
            white-space: nowrap;
            font-size: 11px;
            line-height: 15px;
            color: var(--secondary-text-color);
        }

        /* Its texts are cut, not the line, which would clip a thermostat's room to tap and its focus ring. */
        .sub > span {
            min-width: 0;
            overflow: hidden;
            text-overflow: ellipsis;
        }

        /* Its target is taller than the line, and takes no height of its own. */
        .sub .look-ids-button {
            margin-block: -5px;
        }

        /* ---- The curves ---- */

        .curve {
            display: block;
            width: 100%;
            height: 100%;
        }

        .curve .grid {
            stroke: color-mix(in srgb, var(--secondary-text-color) 12%, transparent);
            stroke-width: 1;
        }

        .curve polyline,
        .curve line {
            fill: none;
            vector-effect: non-scaling-stroke;
            stroke-linejoin: round;
        }

        .curve .temp {
            stroke: var(--co-temperature);
            stroke-width: 2;
        }

        .curve .fill {
            fill: color-mix(in srgb, var(--co-temperature) 12%, transparent);
            stroke: none;
        }

        .curve .hum {
            stroke: color-mix(in srgb, var(--co-humidity) 55%, transparent);
            stroke-width: 1.5;
        }

        .look-tip {
            transform: translate(-50%, -100%);
        }

        .marker[hidden] {
            display: none;
        }

        /* The hovered time's line down the curve and a dot on each of its lines. */
        .marker {
            position: absolute;
            z-index: 1;
            width: 0;
            pointer-events: none;
        }

        .marker span {
            position: absolute;
            inset: 0 auto 0 -0.5px;
            width: 1px;
            background: color-mix(in srgb, var(--primary-text-color) 45%, transparent);
        }

        .marker b {
            position: absolute;
            left: -3px;
            width: 6px;
            height: 6px;
            margin-top: -3px;
            border-radius: 50%;
            background: var(--co-temperature);
            box-shadow: 0 0 0 2px var(--card-background-color, #fff);
        }

        .marker b.hum {
            background: var(--co-humidity);
        }

        /* ---- Rows: the name over its details, the curve, the temperature and the humidity ----
           One grid for every row, the groups' too, so the columns line up down the card. The names take what the longest needs
           and the curves the rest. Past the curves' greatest width the room goes between the two. */

        .groups.rows {
            display: grid;
            gap: 10px;
            grid-template-columns: fit-content(100%) minmax(60px, 1fr) minmax(88px, max-content) minmax(40px, max-content);
        }

        .groups.rows.dry {
            grid-template-columns: fit-content(100%) minmax(60px, 1fr) minmax(88px, max-content);
        }

        .groups.rows.plain {
            grid-template-columns: minmax(0, 1fr) minmax(88px, max-content) minmax(40px, max-content);
        }

        .groups.rows.plain.dry {
            grid-template-columns: minmax(0, 1fr) minmax(88px, max-content);
        }

        .narrow .groups.rows {
            column-gap: 8px;
            grid-template-columns: fit-content(100%) minmax(60px, 1fr) minmax(74px, max-content);
        }

        .narrow .groups.rows.plain {
            grid-template-columns: minmax(0, 1fr) minmax(74px, max-content);
        }

        .groups.rows > div,
        .items.rows,
        .row {
            display: grid;
            grid-template-columns: subgrid;
            grid-column: 1 / -1;
            row-gap: 0;
            min-width: 0;
        }

        .groups.rows .group {
            grid-column: 1 / -1;
        }

        .row {
            align-items: center;
            min-height: calc(46px + var(--co-line-share));
            padding-block: calc(5px + var(--co-line-share) / 2);
        }

        .row + .row::before {
            content: "";
            position: absolute;
            top: 0;
            inset-inline: 0;
            height: 1px;
            background: var(--divider-color);
        }

        /* Clear of the rules over and under it by 2 px and 1 px, the rule over the next row taking the last one. */
        .row .cover {
            inset: 2px -4px 1px;
            width: calc(100% + 8px);
            height: calc(100% - 3px);
            border-radius: 8px;
        }

        .who {
            display: flex;
            flex-direction: column;
            min-width: 0;
        }

        /* A temperature rarely fills its column, so the curve looks as far from it as from the longest name. */
        .row .who {
            padding-inline-end: 14px;
        }

        .narrow .row .who {
            padding-inline-end: 4px;
        }

        .row .n {
            font-size: 14px;
            line-height: 18px;
        }

        .row .look-plot {
            display: block;
            box-sizing: border-box;
            justify-self: end;
            width: 100%;
            max-width: 180px;
            height: 28px;
        }

        .t-cell {
            display: flex;
            align-items: center;
            justify-content: flex-end;
            gap: 2px;
            font-size: 17px;
            line-height: 20px;
        }

        .no-arrow {
            flex: none;
            width: 16px;
        }

        .t-cell small {
            font-size: 12px;
        }

        .h-cell {
            text-align: end;
        }

        .row .h {
            font-size: 13px;
            line-height: 18px;
        }

        .stack {
            display: flex;
            flex-direction: column;
            align-items: flex-end;
        }

        .stack .h {
            font-size: 12px;
            line-height: 16px;
        }

        /* ---- Tiles: the name, the readings, the details and the curve along the bottom ---- */

        .items.tiles {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(min(132px, 100%), 1fr));
            gap: 8px;
        }

        .tile {
            display: flex;
            flex-direction: column;
            padding: 8px 10px 0;
            border-radius: 12px;
            background: var(--co-item);
            overflow: hidden;
        }

        .tile.plain {
            padding-block: calc(8px + var(--co-line-share) / 2);
        }

        .tile .name {
            font-size: 12px;
            line-height: 16px;
            color: var(--secondary-text-color);
        }

        /* The temperature over its details, each on a line of its own, so the tiles side by side show their readings alike,
           however wide each temperature is. With room for them all, the details go on the temperature's line, at the
           tile's right edge. */
        .head,
        .details {
            display: flex;
            flex-direction: column;
            align-items: flex-start;
            min-width: 0;
        }

        .inline .head {
            flex-direction: row;
            align-items: center;
            justify-content: space-between;
            gap: 12px;
        }

        .inline .details {
            flex-direction: row;
            align-items: center;
            gap: 12px;
        }

        .tile .v {
            display: flex;
            align-items: center;
            column-gap: 6px;
            margin-top: 2px;
        }

        .tile .t {
            font-size: 24px;
            line-height: 30px;
            letter-spacing: -0.5px;
        }

        .tile .t small {
            font-size: 13px;
            letter-spacing: 0;
        }

        .tile .h {
            font-size: 13px;
            line-height: 18px;
        }

        /* A glyph starts where its box does plus the side its drawing leaves empty, 6 of 24 units on mdi:water-percent, so
           it is moved back by that to line up with the text. */
        .tile .h ha-icon {
            margin-inline-start: -4px;
        }

        .tile .thermo ha-icon {
            margin-inline-start: -2px;
        }

        .tile .arrow {
            --mdc-icon-size: 18px;
        }

        /* The curve runs to the tile's edges with a line over it alone, not in the cards' framed plot, whose padding would take
           a sixth of a narrow tile's width. A tile stretched to a taller neighbour's height keeps it along its bottom. */
        .plot {
            position: relative;
            box-sizing: border-box;
            margin: auto -10px 0;
            border-top: 1px solid color-mix(in srgb, var(--secondary-text-color) 22%, transparent);
            background: color-mix(in srgb, var(--secondary-text-color) 6%, transparent);
            height: calc(var(--co-chart) + 1px + var(--co-line-share));
            --co-chart: 56px;
        }

        .plot.rows-0-5 {
            --co-chart: 28px;
        }

        .plot.rows-2 {
            --co-chart: 120px;
        }

        .plot.rows-3 {
            --co-chart: 184px;
        }

        .plot .curve {
            position: absolute;
            inset: 0;
        }

        .head:has(+ .plot) {
            margin-bottom: 6px;
        }

        .look-plate.left {
            inset-inline-start: 4px;
        }

        .look-plate.right {
            inset-inline-end: 4px;
        }

        .look-plate.top {
            top: 3px;
        }

        .look-plate.bottom {
            bottom: 3px;
        }

        /* ---- Compact: the name over the readings, as many to a line as fit ---- */

        .items.compact {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(min(100px, 100%), 1fr));
            gap: 6px;
        }

        .chip {
            display: flex;
            flex-direction: column;
            align-items: flex-start;
            padding: calc(5px + var(--co-line-share) / 2) 8px;
            border-radius: 10px;
            background: var(--co-item);
        }

        .chip .name {
            max-width: 100%;
            font-size: 11px;
            line-height: 15px;
            color: var(--secondary-text-color);
        }

        .chip .v {
            display: flex;
            align-items: center;
            column-gap: 4px;
            line-height: 22px;
        }

        .chip .t {
            font-size: 16px;
        }

        .chip .t small,
        .chip .h {
            font-size: 11px;
        }

        .chip .h {
            line-height: 15px;
        }

        .chip .arrow {
            --mdc-icon-size: 14px;
        }

        /* ---- The line ---- */

        ha-card.line {
            display: block;
            padding: 0;
            overflow: visible;
        }

        .look-line {
            border-radius: var(--ha-card-border-radius, 12px);
        }

        .look-line[role="button"] {
            cursor: pointer;
        }

        .look-line:focus-visible {
            outline: 2px solid var(--primary-color);
            outline-offset: -2px;
        }

        .look-line-rest .cold,
        .pop .cold {
            color: var(--co-cold);
        }

        .look-line-rest .warm,
        .pop .warm {
            color: var(--co-warm);
        }

        .look-line-rest .humid,
        .pop .humid {
            color: var(--co-humid);
        }

        /* The counts are small, so what shows their popup reaches the line's whole height and a little to their sides. */
        .look-rest-short {
            padding: 12px 6px;
            margin: -12px -6px;
            max-width: none;
        }

        .pop {
            position: absolute;
            z-index: 3;
            inset-inline-end: 6px;
            top: calc(100% + 6px);
            width: max-content;
            max-width: min(320px, calc(100% - 12px));
            box-sizing: border-box;
            padding: 8px;
            border-radius: 8px;
            font-size: 11px;
            line-height: 15px;
            color: var(--primary-text-color);
            background: var(--card-background-color, #fff);
            border: 1px solid var(--divider-color);
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
            pointer-events: none;
        }

        .pop.above {
            top: auto;
            bottom: calc(100% + 6px);
        }

        .pop[hidden] {
            display: none;
        }

        .pop.pinned {
            pointer-events: auto;
        }

        .pop-in {
            --look-pad: 8px;
        }

        .pop-block + .pop-block {
            margin-top: 8px;
        }

        .pop-name {
            display: flex;
            align-items: center;
            gap: 4px;
            font-size: 12px;
            line-height: 16px;
            font-weight: 600;
            --mdc-icon-size: 13px;
        }

        .pop-id {
            color: var(--secondary-text-color);
            overflow-wrap: anywhere;
            user-select: text;
        }

        .pop-name ha-icon {
            --mdc-icon-size: 13px;
        }

        .look-dialog {
            padding: 0;
            overflow: hidden;
        }

        /* In the dialog the card shrinks to the dialog's height, and its list scrolls, never the dialog. It draws no frame of
           its own, as the dialog is its card. */
        :host([in-dialog]) {
            display: flex;
            flex-direction: column;
            min-height: 0;
        }

        :host([in-dialog]) ha-card {
            flex: 0 1 auto;
            min-height: 0;
            --ha-card-border-width: 0;
            --ha-card-box-shadow: none;
            --ha-card-background: transparent;
        }

        /* ---- Hover ---- */

        @media (hover: hover) {
            .item.opens:hover:not(:has(.part:hover)) .cover {
                background: color-mix(in srgb, var(--secondary-text-color) 12%, transparent);
            }

            .item.opens:is(.warm, .cold, .humid):hover:not(:has(.part:hover)) .cover {
                background: color-mix(in srgb, var(--co-status) 24%, transparent);
            }

            .part:hover {
                color: var(--primary-text-color);
            }

            .look-line[role="button"]:hover:not(:has(.look-rest-long:hover, .look-rest-short:hover)) {
                background: color-mix(in srgb, var(--secondary-text-color) 12%, transparent);
            }
        }
    `,
];
