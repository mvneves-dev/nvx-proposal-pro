import { useEffect, useRef } from 'react'

interface Props { value: string | null; signedBy: string; onSignature: (value: string | null) => void; onName: (value: string) => void }
export function SignaturePad({ value, signedBy, onSignature, onName }: Props) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => { const canvas = ref.current; if (!canvas) return; const rect = canvas.getBoundingClientRect(); const ratio = window.devicePixelRatio || 1; canvas.width = rect.width * ratio; canvas.height = rect.height * ratio; const ctx = canvas.getContext('2d'); if (!ctx) return; ctx.scale(ratio, ratio); ctx.lineWidth = 2; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = '#202127'; if (value) { const image = new Image(); image.onload = () => ctx.drawImage(image, 0, 0, rect.width, rect.height); image.src = value } }, [value])
  const point = (event: React.PointerEvent<HTMLCanvasElement>) => { const rect = event.currentTarget.getBoundingClientRect(); return { x: event.clientX - rect.left, y: event.clientY - rect.top } }
  const start = (event: React.PointerEvent<HTMLCanvasElement>) => { event.currentTarget.setPointerCapture(event.pointerId); const ctx = event.currentTarget.getContext('2d'); const p = point(event); ctx?.beginPath(); ctx?.moveTo(p.x, p.y) }
  const draw = (event: React.PointerEvent<HTMLCanvasElement>) => { if (!event.buttons) return; const ctx = event.currentTarget.getContext('2d'); const p = point(event); ctx?.lineTo(p.x, p.y); ctx?.stroke() }
  const end = () => { const canvas = ref.current; if (canvas) onSignature(canvas.toDataURL('image/png')) }
  const clear = () => { const canvas = ref.current; const ctx = canvas?.getContext('2d'); if (canvas && ctx) ctx.clearRect(0, 0, canvas.width, canvas.height); onSignature(null) }
  return <div className="signature-editor"><canvas ref={ref} className="signature-canvas" onPointerDown={start} onPointerMove={draw} onPointerUp={end} onPointerCancel={end}/><div className="signature-controls"><button className="button-quiet" onClick={clear}>Limpar assinatura</button><input value={signedBy} onChange={(e) => onName(e.target.value)} placeholder="Nome do signatário" aria-label="Nome do signatário"/></div></div>
}
