// The icons Icon draws by name, from Lucide (https://lucide.dev, ISC licence).
//
// Each value is a Lucide icon node: a list of [tag, attributes] shapes on a 24 x 24
// grid, stroked in the text colour. Icons are imported one by one so a bundle only
// carries the ones listed here. An app that needs another Lucide icon can pass its
// node straight to Icon: `import { Rocket } from 'lucide'; <Icon type={Rocket} />`.
import {
  ArrowDown, ArrowLeft, ArrowRight, ArrowUp, BadgeCheck, Bell, Bookmark, Box, Calendar,
  CalendarCheck, Check, ChevronDown, ChevronLeft, ChevronRight, ChevronsUpDown, ChevronUp, Circle,
  CircleAlert, CircleArrowDown, CircleArrowUp, CircleCheck, CircleChevronDown, CircleChevronLeft,
  CircleChevronRight, CircleChevronUp, CircleDot, CircleMinus, CirclePause, CirclePlay,
  CirclePlus, CircleQuestionMark, CircleStop, CircleUser, CircleX, ClipboardList, Clock,
  CloudUpload, Dot, Download, Ellipsis, ExternalLink, File, FileSearch, FileText, FileUp, Flag,
  Folder, FoldVertical, Globe, Grid3x3, Heart, House, Image, Info, Layers, LayoutGrid, List,
  LoaderCircle, LocateFixed, Mail, MapPinOff, MapPinSearch, Menu, Minus, Monitor,
  MonitorSmartphone, Network, Pencil, Phone, Pin, Play, Plus, RectangleHorizontal, RotateCcw,
  RotateCw, Search, Settings, Share, ShoppingBag, SlidersHorizontal, Smartphone, SquarePen,
  SquarePlay, Star, StarHalf, Tablet, TabletSmartphone, Tags, Trash2, TriangleAlert, Tv, Undo2,
  UnfoldVertical, User, Video, VideoOff, Volume2, Watch, X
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
  'chevrons-up-down': ChevronsUpDown,
  'arrow-right': ArrowRight,
  'arrow-left': ArrowLeft,
  'arrow-up': ArrowUp,
  'arrow-down': ArrowDown,
  'rotate-cw': RotateCw,
  'rotate-ccw': RotateCcw,
  'undo-2': Undo2,
  'external-link': ExternalLink,
  'circle-arrow-up': CircleArrowUp,
  'circle-arrow-down': CircleArrowDown,
  'fold-vertical': FoldVertical,
  'unfold-vertical': UnfoldVertical,

  // circles and status
  circle: Circle,
  'circle-dot': CircleDot,
  dot: Dot,
  'circle-check': CircleCheck,
  'circle-x': CircleX,
  'circle-alert': CircleAlert,
  'circle-plus': CirclePlus,
  'circle-minus': CircleMinus,
  'circle-chevron-left': CircleChevronLeft,
  'circle-chevron-right': CircleChevronRight,
  'circle-chevron-up': CircleChevronUp,
  'circle-chevron-down': CircleChevronDown,
  'circle-question-mark': CircleQuestionMark,
  info: Info,
  'triangle-alert': TriangleAlert,
  'badge-check': BadgeCheck,

  // things
  search: Search,
  pencil: Pencil,
  'square-pen': SquarePen,
  trash: Trash2,
  file: File,
  'file-text': FileText,
  'file-search': FileSearch,
  'file-up': FileUp,
  folder: Folder,
  settings: Settings,
  'sliders-horizontal': SlidersHorizontal,
  bell: Bell,
  user: User,
  'circle-user': CircleUser,
  mail: Mail,
  phone: Phone,
  star: Star,
  'star-half': StarHalf,
  heart: Heart,
  bookmark: Bookmark,
  flag: Flag,
  house: House,
  globe: Globe,
  clock: Clock,
  calendar: Calendar,
  'calendar-check': CalendarCheck,
  tags: Tags,
  pin: Pin,
  'locate-fixed': LocateFixed,
  'map-pin-search': MapPinSearch,
  'map-pin-off': MapPinOff,
  'shopping-bag': ShoppingBag,
  box: Box,
  layers: Layers,
  network: Network,
  share: Share,
  image: Image,
  'clipboard-list': ClipboardList,
  list: List,
  'layout-grid': LayoutGrid,
  'grid-3x3': Grid3x3,
  'rectangle-horizontal': RectangleHorizontal,
  video: Video,
  'video-off': VideoOff,
  'volume-2': Volume2,
  play: Play,
  'circle-play': CirclePlay,
  'circle-pause': CirclePause,
  'circle-stop': CircleStop,
  'square-play': SquarePlay,
  'cloud-upload': CloudUpload,
  download: Download,
  monitor: Monitor,
  'monitor-smartphone': MonitorSmartphone,
  smartphone: Smartphone,
  tablet: Tablet,
  'tablet-smartphone': TabletSmartphone,
  tv: Tv,
  watch: Watch,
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
