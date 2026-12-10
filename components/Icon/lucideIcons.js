// The icons Icon draws by name, from Lucide (https://lucide.dev, ISC licence).
//
// Each value is a Lucide icon node: a list of [tag, attributes] shapes on a 24 x 24
// grid, stroked in the text colour. Icons are imported one by one so a bundle only
// carries the ones listed here. An app that needs another Lucide icon can pass its
// node straight to Icon: `import { Rocket } from 'lucide'; <Icon type={Rocket} />`.
import {
  ArrowDown, ArrowLeft, ArrowRight, ArrowUp, Bell, Bookmark, Check, ChevronDown, ChevronLeft,
  ChevronRight, ChevronUp, Circle, CircleAlert, CircleArrowUp, CircleCheck, CircleChevronLeft,
  CirclePlus, CircleQuestionMark, CircleUser, CircleX, ClipboardList, Clock, CloudUpload, Download,
  Ellipsis, File, Flag, FoldVertical, Folder, Globe, Heart, House, Image, Info, List, LoaderCircle,
  Mail, Menu, Minus, Pencil, Phone, Play, Plus, RotateCw, Search, Settings, SquarePen, Star, Trash2,
  TriangleAlert, UnfoldVertical, User, Video, VideoOff, Volume2, X
} from 'lucide';

// By Lucide's own name, so its site can be used to look one up.
const icons = {
  // marks
  x: X,
  plus: Plus,
  minus: Minus,
  check: Check,
  ellipsis: Ellipsis,
  menu: Menu,

  // arrows
  'chevron-right': ChevronRight,
  'chevron-left': ChevronLeft,
  'chevron-down': ChevronDown,
  'chevron-up': ChevronUp,
  'arrow-right': ArrowRight,
  'arrow-left': ArrowLeft,
  'arrow-up': ArrowUp,
  'arrow-down': ArrowDown,
  'rotate-cw': RotateCw,
  'circle-arrow-up': CircleArrowUp,
  'fold-vertical': FoldVertical,
  'unfold-vertical': UnfoldVertical,

  // circles and status
  circle: Circle,
  'circle-check': CircleCheck,
  'circle-x': CircleX,
  'circle-alert': CircleAlert,
  'circle-plus': CirclePlus,
  'circle-chevron-left': CircleChevronLeft,
  'circle-question-mark': CircleQuestionMark,
  info: Info,
  'triangle-alert': TriangleAlert,

  // things
  search: Search,
  pencil: Pencil,
  'square-pen': SquarePen,
  trash: Trash2,
  file: File,
  folder: Folder,
  settings: Settings,
  bell: Bell,
  user: User,
  'circle-user': CircleUser,
  mail: Mail,
  phone: Phone,
  star: Star,
  heart: Heart,
  bookmark: Bookmark,
  flag: Flag,
  house: House,
  globe: Globe,
  clock: Clock,
  image: Image,
  'clipboard-list': ClipboardList,
  list: List,
  video: Video,
  'video-off': VideoOff,
  'volume-2': Volume2,
  play: Play,
  'cloud-upload': CloudUpload,
  download: Download,
  // Icon turns this one, to show something is loading
  'loader-circle': LoaderCircle
};

// Other names for the same icons.
const aliases = {
  close: 'x',
  spinner: 'loader-circle'
};

// Every name Icon knows, aliases included.
export default {
  ...icons,
  ...Object.fromEntries(Object.entries(aliases).map(([alias, name]) => [alias, icons[name]]))
};

// Each icon once, for a grid of them.
export const iconNames = Object.keys(icons);

export const aliasesOf = (name) => Object.keys(aliases).filter((alias) => aliases[alias] === name);
