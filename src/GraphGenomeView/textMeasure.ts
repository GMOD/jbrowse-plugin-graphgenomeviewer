const contexts = new Map<string, CanvasRenderingContext2D | null>()

// The width `text` is drawn at in a CSS `font`, or undefined where there is no
// canvas to measure on
export function measureText(text: string, font: string) {
  let context = contexts.get(font)
  if (context === undefined) {
    context = document.createElement('canvas').getContext('2d')
    if (context) {
      context.font = font
    }
    contexts.set(font, context)
  }
  return context?.measureText(text).width
}
