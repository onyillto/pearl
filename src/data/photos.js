// Interior photos for the gallery and general pages. Files are in public/photos,
// named <id>-640.webp and <id>-1600.webp. They are not tied to a listing: do not use
// them for one unless they show that exact property.
const groups = [
  {
    title: 'Cream living room',
    photos: [
      ['01', 'Cream sofas around a marble-top table, with floor-length beige curtains'],
      ['02', 'Cream sofa with a teal throw in front of beige curtains'],
      ['03', 'Wood-panelled television wall with open shelves and a cream sofa'],
      ['08', 'Beige curtains, a ribbon-shaped ceiling light and a wall clock'],
      ['41', 'View through a doorway into the cream living room'],
    ],
  },
  {
    title: 'Dining area',
    photos: [
      ['04', 'Marble dining table with dark chairs and a backlit mirror'],
      ['06', 'Dining table for six with an indoor tree and framed prints'],
      ['10', 'Dining table, backlit mirror and hand basin'],
    ],
  },
  {
    title: 'Bedroom',
    photos: [
      ['12', 'Double bed with white linen, a wood-panelled wall and a lit ceiling'],
    ],
  },
  {
    title: 'Games room',
    photos: [
      ['13', 'Landing with a pool table and carved stair rail under blue lighting'],
      ['14', 'Pool table and two curved armchairs'],
      ['15', 'Curved armchair beside a green pool table'],
      ['16', 'Pool table in front of a wood-panelled television wall'],
      ['17', 'Games room with a stepped ceiling and ring light'],
      ['18', 'Pool table, wall-mounted television and indoor plant'],
      ['19', 'Pool table and television under a ring light'],
      ['21', 'Armchairs beside the pool table near a tall window'],
      ['22', 'Full view of the games room with pool table and armchairs'],
    ],
  },
  {
    title: 'Kitchen',
    photos: [
      ['23', 'Fitted kitchen with a marble-top island and pale wall units'],
      ['27', 'Kitchen island with the window, sink and fridge behind'],
      ['28', 'Kitchen wall units and worktop under blue ceiling lights'],
      ['29', 'Marble-top island beside a fridge'],
      ['30', 'Kitchen ceiling with blue recessed lighting above two doors'],
      ['31', 'Blue recessed ceiling lights in the kitchen'],
      ['32', 'Kitchen island, fridge and doors'],
    ],
  },
  {
    title: 'Sitting corner',
    photos: [
      ['33', 'Two curved chairs and a round table below a black and white painting'],
      ['34', 'Painting, console table and dartboard in the sitting corner'],
      ['35', 'Sitting corner seen from the carved front door'],
      ['36', 'Sitting corner seen past a marble-effect wall'],
      ['37', 'Sitting corner with a dartboard and frosted glass door'],
      ['38', 'Chairs, round table and frosted glass door'],
      ['39', 'Grey and tan chairs around a small marble table'],
      ['40', 'Tall potted plant against a marble-effect wall'],
    ],
  },
  {
    title: 'Navy living room',
    photos: [
      ['42', 'Navy corner sofa, arched floor lamp and patterned rug'],
      ['43', 'Navy corner sofa beneath a wall clock'],
      ['44', 'Navy sofa beside an arched backlit mirror'],
      ['45', 'Navy corner sofa with a marble-top coffee table'],
      ['46', 'Navy sofa, beige curtains and textured wall art'],
      ['47', 'Navy living room with a lit floor lamp and ceiling light'],
      ['66', 'Arched backlit mirror beside a navy sofa and floor lamp'],
    ],
  },
  {
    title: 'Black living room',
    photos: [
      ['49', 'Black sofas and a curved backlit mirror'],
      ['50', 'Black sofa, marble-top table and open shelving'],
      ['51', 'Shelving and television wall under a lit recessed ceiling'],
      ['52', 'Two black sofas around a marble-top coffee table'],
      ['54', 'Backlit mirror beside the slatted television wall'],
      ['55', 'Television wall with open shelves and a ring light'],
      ['56', 'Television wall, tall shelves and plant under a lit ceiling'],
      ['58', 'Backlit mirror, hallway and open shelves'],
      ['60', 'Lit recessed ceiling above the black living room'],
      ['61', 'Wall panels and shelving behind a black sofa'],
    ],
  },
  {
    title: 'Burgundy living and dining room',
    photos: [
      ['62', 'Burgundy sofa with a dining table and abstract painting behind'],
      ['63', 'Open living and dining room with a burgundy sofa and lit ceiling'],
      ['64', 'Panelled television wall with open shelves and a round table'],
      ['65', 'Two burgundy sofas near a carved front door'],
    ],
  },
]

const toImage = ([id, alt]) => ({
  id,
  alt,
  src: `/photos/${id}-1600.webp`,
  thumb: `/photos/${id}-640.webp`,
  srcset: `/photos/${id}-640.webp 640w, /photos/${id}-1600.webp 1600w`,
})

export const photoGroups = groups.map(({ title, photos }) => ({ title, photos: photos.map(toImage) }))

const allPhotos = photoGroups.flatMap((group) => group.photos)
export const photo = (id) => allPhotos.find((item) => item.id === id)
