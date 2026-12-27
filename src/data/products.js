// Names and descriptions are based on the photos. Add price, sizes and bestSeller when confirmed.
const p = (id, name, category, description) => ({ id, name, category, description, image: `images/${id}.jpg`, price: '', sizes: [], bestSeller: false })
export default [
  p('butterfly', 'Pink butterfly cake', 'Birthday', 'Pink and white swirls with pearls and butterfly toppers.'),
  p('rose', 'Rose garland cake', 'Custom', 'White cream with piped pink roses and gold pearls.'),
  p('oreo-drip', 'Oreo chocolate drip cake', 'Chocolate', 'Glossy chocolate drip, Oreo biscuits and chocolate balls.'),
  p('oreo-swirl', 'Oreo cream swirl cake', 'Chocolate', 'Chocolate drip with cream swirls and Oreo biscuits.'),
  p('bento', 'Chocolate bento cake', 'Chocolate', 'Small boxed cake with a piped message and gold pearls.'),
  p('cherry', 'Cherry border cake', 'Birthday', 'White cake with red piping and little cherries.'),
  p('ribbon', 'Black ribbon birthday cake', 'Birthday', 'White cream, black bows and your birthday message.'),
  p('ribbon-square', 'Square ribbon cake', 'Birthday', 'A square cake with vintage piping and black bows.'),
  p('ribbon-mini', 'Mini ribbon cake', 'Custom', 'A small tall cake with bows and piped hearts.'),
  p('baby-shower', 'Baby shower cake', 'Baby shower', 'Pink and blue rosettes for welcoming a little one.')
]
