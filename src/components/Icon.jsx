import {
  LuArrowRight, LuArrowUpRight, LuArrowLeft, LuArrowDownRight, LuPlus, LuMenu, LuX, LuPhone, LuMail, LuMapPin,
  LuClock, LuCheck, LuCircleAlert, LuCircleCheck, LuLoaderCircle, LuCalendar, LuRotateCcw, LuInfo,
  LuBedDouble, LuBath, LuRuler, LuHouse, LuSlidersHorizontal, LuLayoutGrid, LuRows3, LuTrainFront, LuBike,
  LuFootprints, LuTreePine, LuSun, LuZap, LuPoundSterling, LuPencilRuler, LuCamera, LuFilm, LuKey,
  LuChevronLeft, LuChevronRight, LuLayers, LuArrowUpDown, LuScale, LuEye, LuCompass,
} from 'react-icons/lu';

const map = {
  arrow: LuArrowRight, out: LuArrowUpRight, back: LuArrowLeft, down: LuArrowDownRight, plus: LuPlus, menu: LuMenu,
  close: LuX, phone: LuPhone, mail: LuMail, pin: LuMapPin, clock: LuClock, check: LuCheck, alert: LuCircleAlert,
  success: LuCircleCheck, loader: LuLoaderCircle, calendar: LuCalendar, restart: LuRotateCcw, info: LuInfo,
  bed: LuBedDouble, bath: LuBath, ruler: LuRuler, house: LuHouse, filter: LuSlidersHorizontal, grid: LuLayoutGrid,
  rows: LuRows3, train: LuTrainFront, bike: LuBike, walk: LuFootprints, tree: LuTreePine, sun: LuSun, zap: LuZap,
  pound: LuPoundSterling, drawing: LuPencilRuler, camera: LuCamera, film: LuFilm, key: LuKey, prev: LuChevronLeft,
  next: LuChevronRight, layers: LuLayers, sort: LuArrowUpDown, scale: LuScale, eye: LuEye, compass: LuCompass,
};

// Decorative by default; pass `label` when the icon carries meaning on its own.
export default function Icon({ name, size = 20, label, className, strokeWidth = 1.75 }) {
  const C = map[name];
  if (!C) return null;
  return label
    ? <C size={size} className={className} strokeWidth={strokeWidth} role="img" aria-label={label} focusable="false" />
    : <C size={size} className={className} strokeWidth={strokeWidth} aria-hidden="true" focusable="false" />;
}
