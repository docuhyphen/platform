import {mkdirSync, writeFileSync} from "node:fs";
import path from "node:path";
import {sampleDocuments} from "./sampleDocuments.mjs";

const OUTPUT_DIRECTORY = path.resolve(process.cwd(), "public", "demo-previews");
const PAGE = {width: 595, height: 842, margin: 48};
const CONTENT_WIDTH = PAGE.width - PAGE.margin * 2;
const COLORS = {ink: "#242424", muted: "#616161", line: "#d1d1d1", brand: "#4b6496"};

const escapeXml = (value) => value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

const text = (value, x, y, {size = 10, color = COLORS.ink, weight = 400, anchor = "start"} = {}) =>
    `<text x="${x}" y="${y}" fill="${color}" font-family="Arial, Helvetica, sans-serif" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${escapeXml(value)}</text>`;

const line = (y, color = COLORS.line) =>
    `<line x1="${PAGE.margin}" y1="${y}" x2="${PAGE.width - PAGE.margin}" y2="${y}" stroke="${color}"/>`;

const wrap = (value, limit) => value.split(" ").reduce((lines, word) =>
{
    const current = lines.at(-1);
    if (`${current} ${word}`.length > limit) return [...lines, word];
    return [...lines.slice(0, -1), current ? `${current} ${word}` : word];
}, [""]);

function renderDocument(document)
{
    const right = PAGE.width - PAGE.margin;
    const parts = [
        `<rect width="${PAGE.width}" height="${PAGE.height}" fill="#ffffff"/>`,
        text(document.organization, PAGE.margin, 58, {size: 11, weight: 700, color: COLORS.brand}),
        text(document.reference, right, 58, {color: COLORS.muted, anchor: "end"}),
        line(72),
        text(document.title, PAGE.margin, 112, {size: 22, weight: 700}),
    ];

    document.details.forEach(([label, value], index) =>
    {
        const x = PAGE.margin + (index % 2) * (CONTENT_WIDTH / 2);
        const y = 146 + Math.floor(index / 2) * 42;
        parts.push(text(label, x, y, {size: 9, color: COLORS.muted}), text(value, x, y + 16, {size: 11}));
    });

    parts.push(text(document.sectionTitle, PAGE.margin, 256, {size: 13, weight: 700}));
    const paragraph = wrap(document.paragraph, 92);
    paragraph.forEach((value, index) => parts.push(text(value, PAGE.margin, 278 + index * 16)));

    const tableTop = 278 + paragraph.length * 16 + 24;
    const columnWidth = CONTENT_WIDTH / document.columns.length;
    [document.columns, ...document.rows].forEach((row, rowIndex) =>
    {
        const y = tableTop + rowIndex * 28;
        const isHeader = rowIndex === 0;
        row.forEach((value, columnIndex) => parts.push(text(value, PAGE.margin + columnIndex * columnWidth, y, {
            color: isHeader ? COLORS.muted : COLORS.ink,
            size: isHeader ? 9 : 10,
        })));
        parts.push(line(y + 10));
    });

    parts.push(
        text("Prepared by", PAGE.margin, 760, {size: 9, color: COLORS.muted}),
        text(document.preparedBy, PAGE.margin, 776, {size: 11}),
        text("Page 1 of 1", right, 776, {size: 9, color: COLORS.muted, anchor: "end"}),
    );

    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${PAGE.width} ${PAGE.height}" role="img" aria-label="${escapeXml(document.title)}">\n${parts.join("\n")}\n</svg>\n`;
}

mkdirSync(OUTPUT_DIRECTORY, {recursive: true});
sampleDocuments.forEach((document) => writeFileSync(path.join(OUTPUT_DIRECTORY, `${document.slug}.svg`), renderDocument(document)));
console.log(`Generated ${sampleDocuments.length} document previews.`);
