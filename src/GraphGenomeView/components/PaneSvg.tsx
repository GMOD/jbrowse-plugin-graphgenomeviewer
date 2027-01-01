import { FACET_GAP_PX, FACET_TITLE_PX } from '@jbrowse/bandage-core/facetGrid'
import { PAST_PANE_LABEL_PX } from '@jbrowse/bandage-core/graphLabels'
import { LEGEND_INSET_PX } from '@jbrowse/bandage-core/labelLayout'
import { LABEL_CHAR_PX } from '@jbrowse/bandage-core/overlayLabels'
import { Canvas2DRenderer } from '@jbrowse/bandage-core/renderer/Canvas2DRenderer'
import { abgrToCssRgba } from '@jbrowse/bandage-core/renderer/colorBits'
import { svgCanvas } from '@jbrowse/bandage-core/renderer/svgCanvas'
import { PaintLayer } from '@jbrowse/core/util/paintLayer'

import {
  CLASS_GAP_PX,
  COLUMN_GAP_PX,
  NOTE_GAP_PX,
  keyParts,
  stripColumns,
} from '../keyLayout'
import {
  countWords,
  drawnLegendSections,
  facetKeyRows,
  rowPitch,
  swatchColumn,
  swatchWidth,
  walkKeyRow,
} from '../legendSections'
import { PANE_RULE_CSS } from '../pane/paneBase'
import BubbleHalos from './BubbleHalos'
import BubbleLeader from './BubbleLeader'
import GenePins from './GenePins'
import HighlightSpans from './HighlightSpans'
import { DIMMED_OPACITY } from './LabelChip'
import LabelLayer from './LabelLayer'
import { SvgSwatch } from './LegendSwatch'
import { InFigure } from './PaneLayer'
import { paintReferenceStrip } from './ReferenceStripOverlay'
import { paintTubeMap } from './TubeMapOverlay'
import { canvasCtx } from './alphaCtx'

import type { LegendRow } from '../legendSections'
import type { GraphPaneModel } from '../model'
import type { WalkLift } from '@jbrowse/bandage-core/walkHighlight'

const FONT = { fontFamily: 'sans-serif', fontSize: 11 }
const ROW_PX = 16
const RASTER_SCALE = 2

// The drawing's nodes and edges through the pane's own transform, so the
// export lines up with the linear view's ruler wherever the screen does
// eslint-disable-next-line local/no-restricted-syntax -- drawn inside a frozen SVG figure
function Body({
  model,
  lift,
  drawPaths,
  width,
  height,
  rasterize,
}: {
  model: GraphPaneModel
  lift: WalkLift | undefined
  drawPaths: boolean
  width: number
  height: number
  rasterize: boolean
}) {
  // the view as it is, though a gesture's window may not have settled yet
  const built = model.buildDrawing(lift, drawPaths, model.liveBuildView)
  if (!built) {
    return null
  }
  const k = rasterize ? RASTER_SCALE : 1
  const vector = rasterize ? undefined : svgCanvas(width, height)
  const canvas = vector?.canvas ?? document.createElement('canvas')
  if (!vector) {
    canvas.width = Math.round(width * k)
    canvas.height = Math.round(height * k)
  }
  const { scaleX, scaleY, translateX, translateY } = model.screenTransform
  const renderer = new Canvas2DRenderer(canvas)
  renderer.uploadGeometry(built.batch)
  renderer.updateTransform({
    scaleX: scaleX * k,
    scaleY: scaleY * k,
    translateX: translateX * k,
    translateY: translateY * k,
    dpr: k,
  })
  renderer.render([0, 0, 0, 0])
  return vector ? (
    <svg width={width} height={height} overflow="hidden">
      <g dangerouslySetInnerHTML={{ __html: vector.markup() }} />
    </svg>
  ) : (
    <image width={width} height={height} href={canvas.toDataURL('image/png')} />
  )
}

interface KeyRow {
  key: string
  width: number
  height: number
  draw: (left: number) => React.ReactNode
}

// A legend row as the screen lays it out: its swatch, then its words, the
// line under it if any, which a `flat` row has after its words; a note, or a
// title over classes, is grey words alone. A `column` is the slot every swatch
// of the key is centred in.
function svgRow(
  row: LegendRow,
  id: string,
  pitch = ROW_PX,
  column?: number,
  flat = false,
): KeyRow {
  const { swatch } = row
  const slot = swatch ? (column ?? swatchWidth(swatch)) : 0
  const indent = swatch ? slot + 5 : 0
  const under = column === undefined ? 0 : indent
  const words = (row.strong ?? '') + row.label
  const reserved = row.sizer === undefined ? '' : ` ${countWords(row.sizer)}`
  const after = flat && row.under ? ` ${row.under}` : ''
  const below = flat ? undefined : row.under
  return {
    key: row.key,
    width: Math.max(
      indent + (words + after + reserved).length * LABEL_CHAR_PX,
      under + (below?.length ?? 0) * LABEL_CHAR_PX,
    ),
    height: below === undefined ? pitch : pitch * 2,
    draw: left => (
      <g key={row.key} {...FONT} fill={swatch ? undefined : '#666'}>
        {row.count && row.title ? <title>{row.title}</title> : null}
        {swatch ? (
          <SvgSwatch
            swatch={swatch}
            x={left + (slot - swatchWidth(swatch)) / 2}
            id={id}
          />
        ) : null}
        <text x={left + indent} y={0}>
          {row.strong ? <tspan fontWeight="bold">{row.strong}</tspan> : null}
          {row.label}
          {after ? <tspan fill="#666">{after}</tspan> : null}
          {row.count ? <tspan>{` ${countWords(row.count)}`}</tspan> : null}
        </text>
        {below ? (
          <text x={left + under} y={pitch}>
            {below}
          </text>
        ) : null}
      </g>
    ),
  }
}

// The screen's legend panel, its symbols in lines and its notes under them
// where the screen lays it so, in a corner
// eslint-disable-next-line local/no-restricted-syntax -- drawn inside a frozen SVG figure
function Keys({
  model,
  idPrefix,
}: {
  model: GraphPaneModel
  idPrefix: string
}) {
  const sections = drawnLegendSections(model)
  if (sections.length === 0) {
    return null
  }
  const all = sections.flatMap(section => section.rows)
  const pitch = rowPitch(all)
  const column = swatchColumn(all)
  const strip = model.keyInCorner
  const drawn = (testid: string, row: LegendRow, slot?: number) =>
    svgRow(row, `${idPrefix}-${testid}-${row.key}`, pitch, slot, strip)
  const { symbols, notes } = keyParts(sections)
  const placed: { row: KeyRow; x: number; y: number }[] = []
  let width = 0
  let height = 0
  const place = (row: KeyRow, x: number, y: number) => {
    placed.push({ row, x, y })
    width = Math.max(width, x + row.width)
    height = Math.max(height, y + row.height)
  }
  const pad = 6
  if (strip) {
    const columns = stripColumns(
      symbols,
      (row, titled) => drawn('', row, titled ? undefined : column).width,
      model.keyPx,
    )
    for (const units of columns) {
      const left = width > 0 ? width + COLUMN_GAP_PX : 0
      units
        .flatMap(({ lines, ...unit }) => lines.map(line => ({ ...unit, line })))
        .forEach(({ testid, titled, line }, i) => {
          let x = left
          for (const row of line) {
            const laid = drawn(testid, row, titled ? undefined : column)
            place(laid, x, i * pitch)
            x += laid.width + CLASS_GAP_PX
          }
        })
    }
    let x = 0
    let y = height
    for (const { testid, rows } of notes) {
      for (const row of rows) {
        const laid = drawn(testid, row)
        if (x > 0 && x + laid.width > model.keyPx) {
          x = 0
          y += pitch
        }
        place(laid, x, y)
        x += laid.width + NOTE_GAP_PX
      }
    }
  } else {
    for (const { testid, rows } of [...symbols, ...notes]) {
      for (const row of rows) {
        place(drawn(testid, row, column), 0, height)
      }
    }
  }
  const boxWidth = width + pad * 2
  const boxHeight = height + pad
  // under legend.placement 'corner', in the screen's corner, against its
  // edges there
  const corner = model.keyInCorner ? model.keyCorner : undefined
  const left =
    (model.showsKeyRule
      ? model.drawingWidth + LEGEND_INSET_PX
      : corner?.corner.endsWith('left')
        ? LEGEND_INSET_PX
        : model.paneWidth - LEGEND_INSET_PX - boxWidth) + pad
  const top = corner?.corner.startsWith('bottom')
    ? model.canvasHeight - LEGEND_INSET_PX - boxHeight
    : (corner?.y0 ?? LEGEND_INSET_PX + model.referenceStripZonePx)
  const baseline = top + pad / 2 + pitch / 2 + 4
  return (
    <g data-testid="graph-svg-keys">
      <rect
        x={left - pad}
        y={top}
        width={boxWidth}
        height={boxHeight}
        rx={3}
        fill="#fff"
        stroke={model.keyHoldsFoot && corner ? PANE_RULE_CSS : undefined}
      />
      {placed.map(({ row, x, y }) => (
        <g key={row.key} transform={`translate(0 ${baseline + y})`}>
          {row.draw(left + x)}
        </g>
      ))}
    </g>
  )
}

// Words on a pale rounded backing, as the screen's labels sit
// eslint-disable-next-line local/no-restricted-syntax -- drawn inside a frozen SVG figure
function Chip({
  x,
  y,
  text,
  fontSize,
  anchor,
  ink = '#18181c',
  bold = false,
}: {
  x: number
  y: number
  text: string
  fontSize: number
  anchor: 'start' | 'middle'
  ink?: string
  bold?: boolean
}) {
  const w = text.length * fontSize * 0.56 + 6
  const left = anchor === 'middle' ? x - w / 2 : x - 3
  return (
    <>
      <rect
        x={left}
        y={y - fontSize * 0.65}
        width={w}
        height={fontSize * 1.3}
        rx={3}
        fill="#fff"
        fillOpacity={0.8}
      />
      <text
        x={x}
        y={y + fontSize * 0.35}
        textAnchor={anchor}
        fontSize={fontSize}
        fontWeight={bold ? 'bold' : undefined}
        fill={ink}
      >
        {text}
      </text>
    </>
  )
}

// The node lengths written on the drawing
// eslint-disable-next-line local/no-restricted-syntax -- drawn inside a frozen SVG figure
function SizeLabels({ model }: { model: GraphPaneModel }) {
  return (
    <g fontFamily={FONT.fontFamily}>
      {model.overlayLabels.sizes.map(
        ({ key, node, text, x, y, color, pastPane }) => (
          <g
            key={key}
            opacity={model.nodeFaded(node) ? DIMMED_OPACITY : undefined}
          >
            <Chip
              x={x}
              y={y}
              text={text}
              fontSize={pastPane ? PAST_PANE_LABEL_PX : 10}
              bold={pastPane}
              anchor="middle"
              {...(color === undefined ? {} : { ink: abgrToCssRgba(color) })}
            />
          </g>
        ),
      )}
    </g>
  )
}

// eslint-disable-next-line local/no-restricted-syntax -- drawn inside a frozen SVG figure
function RowLabels({ model }: { model: GraphPaneModel }) {
  return (
    <g fontFamily={FONT.fontFamily}>
      {model.visibleRowLabels.map(({ label, y, top }) => (
        <Chip
          key={y}
          x={10}
          y={top}
          text={label}
          fontSize={11}
          anchor="start"
        />
      ))}
    </g>
  )
}

// Each entry of a key line at its x on its line: whole, in order, and on to a
// new line where the next would pass `width`
export function wrappedKeyLine(rows: readonly KeyRow[], width: number) {
  const placed: { row: KeyRow; x: number; line: number }[] = []
  let x = 6
  let line = 0
  for (const row of rows) {
    if (x > 6 && x + row.width > width - 6) {
      x = 6
      line += 1
    }
    placed.push({ row, x, line })
    x += row.width + 14
  }
  return placed
}

// Each lifted walk in a panel of its own, its key as the panel's title
// eslint-disable-next-line local/no-restricted-syntax -- drawn inside a frozen SVG figure
function Facets({
  model,
  rasterize,
  idPrefix,
}: {
  model: GraphPaneModel
  rasterize: boolean
  idPrefix: string
}) {
  const panels = model.facetPanels
  const grid = model.facetGrid
  const place = model.facetPlacement
  if (!panels || !grid || !place) {
    return null
  }
  const { columns, width, height } = grid
  const keyY = grid.total + FACET_GAP_PX + 14
  const key = wrappedKeyLine(
    facetKeyRows(model).map((row, i) =>
      svgRow(row, `${idPrefix}-facet-key-${i}`),
    ),
    model.paneWidth,
  )
  return (
    <>
      <g transform={`translate(0 ${keyY})`}>
        {key.map(({ row, x, line }) => (
          <g key={row.key} transform={`translate(0 ${line * ROW_PX})`}>
            {row.draw(x)}
          </g>
        ))}
      </g>
      {panels.map((lift, i) => {
        const cell = place.cells[i]!
        const x = (cell % columns) * (width + FACET_GAP_PX)
        const y =
          Math.floor(cell / columns) * (FACET_TITLE_PX + height + FACET_GAP_PX)
        const walk = lift.walks[0]!
        const title = svgRow(walkKeyRow(model, walk), `${idPrefix}-facet-${i}`)
        return (
          <g key={walk.name} transform={`translate(${x} ${y})`}>
            <g transform={`translate(0 ${ROW_PX - 2})`}>{title.draw(6)}</g>
            <g transform={`translate(0 ${FACET_TITLE_PX})`}>
              <Body
                model={model}
                lift={lift}
                drawPaths={false}
                width={width}
                height={height}
                rasterize={rasterize}
              />
            </g>
          </g>
        )
      })}
    </>
  )
}

// The pane as the screen draws it, for the linear view's SVG export: the
// canvas's ink, the tube map and reference strip painters, and the SVG
// overlays the screen mounts over them. Hover and selection are left out.
export default function PaneSvg({
  model,
  rasterize = false,
  idPrefix,
}: {
  model: GraphPaneModel
  rasterize?: boolean
  idPrefix: string
}) {
  const width = model.paneWidth
  const height = model.canvasHeight
  const tubeMap = !!model.layoutResult?.tubeMap
  const opts = { rasterizeLayers: rasterize }
  const clipId = `${idPrefix}-drawing-clip`
  const clipped = model.followsWindow
  const clipWidth = model.showsKeyRule ? model.drawingWidth : width
  const clipTop = model.drawingCut?.top ?? 0
  return (
    <g data-testid="graph-pane-svg">
      {clipped ? (
        <defs>
          <clipPath id={clipId}>
            <rect width={clipWidth} height={height - clipTop} y={clipTop} />
          </clipPath>
        </defs>
      ) : null}
      <g clipPath={clipped ? `url(#${clipId})` : undefined}>
        {model.facetPanels ? (
          <Facets model={model} rasterize={rasterize} idPrefix={idPrefix} />
        ) : tubeMap ? (
          <PaintLayer
            width={width}
            height={height}
            opts={opts}
            paint={ctx => {
              paintTubeMap(canvasCtx(ctx), model, { highlightNode: null })
            }}
          />
        ) : (
          <Body
            model={model}
            lift={model.drawnHighlight}
            drawPaths={model.effectiveDrawPaths}
            width={width}
            height={height}
            rasterize={rasterize}
          />
        )}
        {/* in the screen's stacking order, bottom first */}
        {model.facetPanels ? null : (
          <InFigure.Provider value>
            <HighlightSpans model={model} />
            <BubbleHalos model={model} />
            <GenePins model={model} lit={false} />
            <SizeLabels model={model} />
            <LabelLayer model={model} />
            <RowLabels model={model} />
          </InFigure.Provider>
        )}
      </g>
      {model.showsKeyRule ? (
        <line
          data-testid="graph-key-rule"
          x1={clipWidth + 0.5}
          x2={clipWidth + 0.5}
          y2={height}
          stroke={PANE_RULE_CSS}
        />
      ) : null}
      {model.referenceStripShown ? (
        <PaintLayer
          width={width}
          height={height}
          opts={opts}
          paint={ctx => {
            paintReferenceStrip(canvasCtx(ctx), model, {
              lit: undefined,
              dpr: 1,
            })
          }}
        />
      ) : null}
      {model.facetPanels ? null : (
        <>
          <BubbleLeader model={model} pinnedOnly />
          {model.legendShown ? (
            <Keys model={model} idPrefix={idPrefix} />
          ) : null}
        </>
      )}
    </g>
  )
}
