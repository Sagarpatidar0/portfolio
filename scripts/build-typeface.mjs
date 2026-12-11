// One-off: converts the display font into the JSON outline format three.js
// extrudes into 3D letters. Run with `node scripts/build-typeface.mjs`.
import { readFileSync, writeFileSync } from 'node:fs'
import opentype from 'opentype.js'

const SRC = 'node_modules/@fontsource/anybody/files/anybody-latin-900-normal.woff'
const OUT = 'src/three/anybody-black.typeface.json'
const KEEP = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789&.,!?-'

const buf = readFileSync(SRC)
const font = opentype.parse(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength))
const scale = 100000 / ((font.unitsPerEm || 2048) * 72)
const round = Math.round
const glyphs = {}

for (const ch of KEEP) {
  const glyph = font.charToGlyph(ch)
  if (!glyph || glyph.index === 0) continue
  const token = {
    ha: round(glyph.advanceWidth * scale),
    x_min: round((glyph.xMin ?? 0) * scale),
    x_max: round((glyph.xMax ?? 0) * scale),
    o: '',
  }
  for (const c of glyph.path.commands) {
    const type = c.type.toLowerCase() === 'c' ? 'b' : c.type.toLowerCase()
    token.o += type + ' '
    if (c.x !== undefined && c.y !== undefined) token.o += round(c.x * scale) + ' ' + round(c.y * scale) + ' '
    if (c.x1 !== undefined && c.y1 !== undefined) token.o += round(c.x1 * scale) + ' ' + round(c.y1 * scale) + ' '
    if (c.x2 !== undefined && c.y2 !== undefined) token.o += round(c.x2 * scale) + ' ' + round(c.y2 * scale) + ' '
  }
  glyphs[ch] = token
}

const json = {
  glyphs,
  familyName: 'Anybody Black',
  ascender: round(font.ascender * scale),
  descender: round(font.descender * scale),
  underlinePosition: font.tables.post.underlinePosition,
  underlineThickness: font.tables.post.underlineThickness,
  boundingBox: { xMin: font.tables.head.xMin, xMax: font.tables.head.xMax, yMin: font.tables.head.yMin, yMax: font.tables.head.yMax },
  resolution: 1000,
}
writeFileSync(OUT, JSON.stringify(json))
console.log('glyphs', Object.keys(glyphs).length, 'bytes', JSON.stringify(json).length, 'capH(S ha)', glyphs.S?.ha, 'asc', json.ascender)
