import b from '../data/business'
// WhatsApp when a number is set; otherwise copy the message and open Facebook.
export default function send(text) {
  if (!b.whatsapp) { navigator.clipboard?.writeText(text).catch(()=>{}) }
  window.open(b.whatsapp ? `https://wa.me/${b.whatsapp}?text=${encodeURIComponent(text)}` : b.facebook, '_blank', 'noopener')
  return b.whatsapp ? 'WhatsApp opened. Press send there to finish.' : 'Facebook opened. Paste your copied message into Messenger. If nothing was copied, type your details there.'
}
