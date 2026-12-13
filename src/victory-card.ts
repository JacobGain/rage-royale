export const cardWidth = 720
export const cardHeight = 1280
const nameFont = 'system-ui, sans-serif'
const displayFont = '"Archivo Black", system-ui, sans-serif'
const nameWidth = 516
const minimumNameSize = 32

function nameStyle(size: number) {
  return 'bold ' + size + 'px ' + nameFont
}

function writeCrown(ctx: CanvasRenderingContext2D, x: number, y: number) {
  ctx.beginPath()
  ctx.moveTo(x - 33, y - 21)
  ctx.lineTo(x - 17, y - 8)
  ctx.lineTo(x, y - 28)
  ctx.lineTo(x + 17, y - 8)
  ctx.lineTo(x + 33, y - 21)
  ctx.lineTo(x + 25, y + 19)
  ctx.lineTo(x - 25, y + 19)
  ctx.closePath()
  ctx.fill()
}

export function drawVictoryCard(
  ctx: CanvasRenderingContext2D,
  name: string,
  direction: 'ltr' | 'rtl',
) {
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.direction = 'ltr'
  const center = cardWidth / 2

  ctx.fillStyle = '#10192b'
  ctx.fillRect(0, 0, cardWidth, cardHeight)
  ctx.lineWidth = 4
  ctx.strokeStyle = '#4778b5'
  ctx.strokeRect(32, 32, cardWidth - 64, cardHeight - 64)

  ctx.fillStyle = '#bccadd'
  ctx.font = 'bold 30px ' + nameFont
  ctx.fillText('Victory', center, 145)
  ctx.fillStyle = '#ffd66a'
  ctx.font = '154px ' + displayFont
  ctx.fillText('3–0', center, 281)

  ctx.fillStyle = '#174695'
  ctx.fillRect(64, 445, 592, 260)
  ctx.fillStyle = '#ffd66a'
  for (const x of [266, 360, 454]) writeCrown(ctx, x, 521)
  ctx.fillStyle = '#f7f0e2'
  ctx.font = nameStyle(64)
  ctx.fillText('You', center, 625)

  ctx.fillStyle = '#9e3056'
  ctx.fillRect(64, 737, 592, 260)
  ctx.fillStyle = '#f7f0e2'
  ctx.font = '36px ' + displayFont
  ctx.fillText('0', center, 808)

  ctx.direction = direction
  let size = 64
  ctx.font = nameStyle(size)
  while (ctx.measureText(name).width > nameWidth && size > minimumNameSize) {
    size -= 2
    ctx.font = nameStyle(size)
  }
  const fits = ctx.measureText(name).width <= nameWidth
  ctx.fillText(fits && name ? name : 'Rival', center, 914)

  ctx.direction = 'ltr'
  ctx.fillStyle = '#ffd66a'
  ctx.font = '32px ' + displayFont
  ctx.fillText('Rage Royale', center, 1146)
  return fits
}
