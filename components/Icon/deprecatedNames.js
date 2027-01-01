// Icon names from before Volta moved to Lucide, and the name to use now.
//
// They still draw, as the Lucide icon, and warn once each. Remove this file in the next
// major version (docs/backlog/remove-deprecated-icon-names.md). Logos (apple, facebook,
// twitter, ...) are not here because Lucide has none.
//
// By new name, so each icon's old names read together.
const oldNames = {
  // marks
  x: ['xmark', 'multiply', 'times'],
  check: ['checkmark'],
  menu: ['line.3.horizontal', 'bars'],
  ellipsis: ['more'],

  // arrows
  'chevron-down': ['chevron.down', 'chevrondown', 'paddledown'],
  'chevron-left': ['chevron.left', 'chevronleft', 'paddleleft'],
  'chevron-right': ['chevron.right', 'chevronright', 'paddleright'],
  'chevron-up': ['chevron.up', 'chevronup', 'paddleup'],
  'chevrons-up-down': ['sortable'],
  'circle-chevron-down': ['chevrondowncircle'],
  'circle-chevron-left': ['chevron.backward.circle.fill', 'chevronleftcircle'],
  'circle-chevron-right': ['chevronrightcircle'],
  'circle-chevron-up': ['chevronupcircle'],
  'arrow-right': ['arrow.right', 'link'],
  'arrow-left': ['arrow.left'],
  'arrow-up': ['arrow.up'],
  'arrow-down': ['arrow.down'],
  'circle-arrow-up': ['arrow-up-circle', 'uploadsolid'],
  'circle-arrow-down': ['downloadcircle', 'downloadsolid'],
  'rotate-cw': ['arrow.clockwise'],
  'rotate-ccw': ['replay', 'replaycircle'],
  'undo-2': ['undo'],
  'external-link': ['external'],
  'fold-vertical': ['rectangle.compress.vertical'],
  'unfold-vertical': ['rectangle.expand.vertical'],

  // circles and status
  circle: ['circle.fill', 'circle.no.fill'],
  'circle-dot': ['circle.circle.fill'],
  'circle-check': ['checkmark.circle.fill', 'check-circle', 'checkcircle', 'checksolid'],
  'circle-x': ['xmark.circle.fill', 'times-circle', 'reset', 'resetcircle', 'resetsolid'],
  'circle-alert': ['exclamationmark.circle.fill', 'exclamationcircle', 'exclamationsolid'],
  'circle-plus': ['plus.circle.fill', 'pluscircle', 'plussolid'],
  'circle-minus': ['minuscircle', 'minussolid'],
  'circle-question-mark': ['questionmark.circle', 'questionmark', 'question', 'questioncircle', 'questionsolid'],
  info: ['info.circle', 'infocircle'],
  'triangle-alert': ['exclamationmark.triangle', 'exclamationmark.triangle.fill', 'exclamation.triangle', 'exclamation'],
  'badge-check': ['checkmark.seal.fill'],

  // media
  play: ['arrowtriangle.right.fill'],
  'circle-play': ['playcircle', 'playsolid', 'playalt'],
  'circle-pause': ['pausecircle'],
  'circle-stop': ['stopcircle', 'stopsolid'],
  'square-play': ['play.rectangle'],
  video: ['video-camera'],
  'video-off': ['video.slash'],
  'volume-2': ['speaker.wave.2', 'volume-up', 'audio'],

  // things
  search: ['magnifyingglass', 'searchicon'],
  pencil: ['pencil-alt', 'pencil.circle.fill', 'editpencil'],
  'square-pen': ['square.and.pencil'],
  file: ['doc', 'doc.fill'],
  'file-text': ['doc.plaintext', 'doc.richtext.fill'],
  'file-search': ['doc.text.magnifyingglass'],
  'file-up': ['arrow.up.doc'],
  folder: ['folder.fill'],
  settings: ['gear'],
  'sliders-horizontal': ['slider.horizontal.3'],
  user: ['person'],
  'circle-user': ['person.crop.circle', 'profile'],
  mail: ['envelope'],
  star: ['star.fill', 'favorite'],
  'star-half': ['star.leadinghalf.filled'],
  flag: ['flag.circle.fill'],
  house: ['house.fill'],
  globe: ['locales'],
  'clipboard-list': ['list.clipboard'],
  list: ['list.bullet', 'list.bullet.circle.fill', 'listcircle'],
  download: ['square.and.arrow.down'],
  pin: ['pin.fill'],
  'locate-fixed': ['location.fill.viewfinder'],
  'map-pin-search': ['location.magnifyingglass'],
  'map-pin-off': ['location.slash.fill'],
  'shopping-bag': ['bag'],
  box: ['object'],
  'rectangle-horizontal': ['rectangle'],
  'layout-grid': ['rectangle.grid.2x2', 'grid'],
  'grid-3x3': ['square.grid.4x3.fill'],
  layers: ['square.stack.3d.up'],

  // devices
  monitor: ['desktopcomputer', 'mac', 'screen'],
  'monitor-smartphone': ['laptopcomputer.and.iphone'],
  smartphone: ['iphone'],
  tablet: ['ipad.landscape'],
  'tablet-smartphone': ['ipad/iphone'],
  tv: ['appletv', 'appletv.fill'],
  watch: ['applewatch', 'applewatch.watchface']
};

// Old name to new name
const deprecatedNames = Object.fromEntries(
  Object.entries(oldNames).flatMap(([name, olds]) => olds.map((old) => [old, name]))
);

// The old names that were solid and have a Lucide outline that fills cleanly
export const filledNames = ['arrowtriangle.right.fill', 'circle.fill', 'star.fill'];

export default deprecatedNames;
