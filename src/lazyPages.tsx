/* eslint-disable react-refresh/only-export-components */
import { lazy, type ComponentType } from 'react';
import { stripLanguage } from './i18n';

// A lazy page that renders synchronously once preloaded, so prerendered content never blanks out
function lazyPage(load: () => Promise<ComponentType>) {
  let Loaded: ComponentType | undefined;
  const Fallback = lazy(() => load().then((component) => ({ default: component })));
  const Page = () => (Loaded ? <Loaded /> : <Fallback />);
  Page.preload = () => load().then((component) => { Loaded = component; });
  return Page;
}

export const About = lazyPage(() => import('./pages/About').then((m) => m.About));
export const ProjectDetail = lazyPage(() => import('./pages/ProjectDetail').then((m) => m.ProjectDetail));
export const CellaMedical = lazyPage(() => import('./pages/CellaMedical').then((m) => m.CellaMedical));
export const Resources = lazyPage(() => import('./pages/Resources').then((m) => m.Resources));
export const Projects = lazyPage(() => import('./pages/Projects').then((m) => m.Projects));

export const Magma = lazyPage(() => import('./magma/MagmaPage').then((m) => m.MagmaPage));

export const MagmaSlider = lazyPage(() => import('./magma/slider/SliderDetailPage').then((m) => m.SliderDetailPage));

export const MagmaCheckbox = lazyPage(() => import('./magma/checkbox/CheckboxDetailPage').then((m) => m.CheckboxDetailPage));
export const MagmaSelect = lazyPage(() => import('./magma/select/SelectDetailPage').then((m) => m.SelectDetailPage));
export const MagmaSwitch = lazyPage(() => import('./magma/switch/SwitchDetailPage').then((m) => m.SwitchDetailPage));

export const MagmaTooltip = lazyPage(() => import('./magma/tooltip/TooltipDetailPage').then((m) => m.TooltipDetailPage));
export const MagmaInput = lazyPage(() => import('./magma/input/InputDetailPage').then((m) => m.InputDetailPage));
export const MagmaToast = lazyPage(() => import('./magma/toast/ToastDetailPage').then((m) => m.ToastDetailPage));
export const MagmaDialog = lazyPage(() => import('./magma/dialog/DialogDetailPage').then((m) => m.DialogDetailPage));
export const MagmaCalendar = lazyPage(() => import('./magma/calendar/CalendarDetailPage').then((m) => m.CalendarDetailPage));
export const MagmaSpinner = lazyPage(() => import('./magma/spinner/SpinnerDetailPage').then((m) => m.SpinnerDetailPage));
export const MagmaProgress = lazyPage(() => import('./magma/progress/ProgressDetailPage').then((m) => m.ProgressDetailPage));
export const Showcase = lazyPage(() => import('./magma/showcase/ShowcasePage').then((m) => m.ShowcasePage));
export const MagmaTable = lazyPage(() => import('./magma/datatable/DataTableDetailPage').then((m) => m.DataTableDetailPage));
export const MagmaStepper = lazyPage(() => import('./magma/stepper/StepperDetailPage').then((m) => m.StepperDetailPage));
export const MagmaButton = lazyPage(() => import('./magma/button/ButtonDetailPage').then((m) => m.ButtonDetailPage));
export const MagmaDrawer = lazyPage(() => import('./magma/drawer/DrawerDetailPage').then((m) => m.DrawerDetailPage));
export const MagmaTabs = lazyPage(() => import('./magma/tabs/TabsDetailPage').then((m) => m.TabsDetailPage));

export const MagmaPagination = lazyPage(() => import('./magma/pagination/PaginationDetailPage').then((m) => m.PaginationDetailPage));
export const MagmaCommandPalette = lazyPage(() => import('./magma/command-palette/CommandPaletteDetailPage').then((m) => m.CommandPaletteDetailPage));
export const MagmaActivity = lazyPage(() => import('./magma/activity/ActivityDetailPage').then((m) => m.ActivityDetailPage));
export const MagmaAvatar = lazyPage(() => import('./magma/avatar/AvatarDetailPage').then((m) => m.AvatarDetailPage));
export const MagmaRating = lazyPage(() => import('./magma/rating/RatingDetailPage').then((m) => m.RatingDetailPage));
export const MagmaFileUpload = lazyPage(() => import('./magma/file-upload/FileUploadDetailPage').then((m) => m.FileUploadDetailPage));
export const MagmaAnimatedIcons = lazyPage(() => import('./magma/animated-icons/AnimatedIconsDetailPage').then((m) => m.AnimatedIconsDetailPage));
export const MagmaComponent = lazyPage(() => import('./magma/detail/ComponentDetailPage').then((m) => m.ComponentDetailPage));

export const preloadPage = (pathname: string) => {
  const bare = stripLanguage(pathname).replace(/\/$/, '');
  if (bare === '/projects/magma') return Magma.preload();
  if (bare === '/projects/magma/slider') return MagmaSlider.preload();
  if (bare === '/projects/magma/checkbox') return MagmaCheckbox.preload();
  if (bare === '/projects/magma/select') return MagmaSelect.preload();
  if (bare === '/projects/magma/switch') return MagmaSwitch.preload();
  if (bare === '/projects/magma/tabs') return MagmaTabs.preload();
  if (bare === '/projects/magma/dialog') return MagmaDialog.preload();
  if (bare === '/projects/magma/calendar') return MagmaCalendar.preload();
  if (bare === '/projects/magma/spinner') return MagmaSpinner.preload();
  if (bare === '/projects/magma/progress') return MagmaProgress.preload();
  if (bare === '/projects/magma/table') return MagmaTable.preload();
  if (bare === '/projects/magma/stepper') return MagmaStepper.preload();
  if (bare === '/projects/magma/button') return MagmaButton.preload();
  if (bare === '/projects/magma/drawer') return MagmaDrawer.preload();
  if (bare === '/projects/magma/toast') return MagmaToast.preload();
  if (bare === '/projects/magma/input') return MagmaInput.preload();
  if (bare === '/projects/magma/tooltip') return MagmaTooltip.preload();
  if (bare === '/projects/magma/file-upload') return MagmaFileUpload.preload();
  if (bare === '/projects/magma/activity') return MagmaActivity.preload();
  if (bare === '/projects/magma/avatar') return MagmaAvatar.preload();
  if (bare === '/projects/magma/rating') return MagmaRating.preload();
  if (bare === '/projects/magma/command-palette') return MagmaCommandPalette.preload();
  if (bare === '/projects/magma/pagination') return MagmaPagination.preload();
  if (bare === '/projects/magma/animated-icons') return MagmaAnimatedIcons.preload();
  if (bare.startsWith('/projects/magma/')) return MagmaComponent.preload();
  const section = bare.split('/')[1];
  const page = { about: About, project: ProjectDetail, resources: Resources, projects: Projects }[section];
  return page ? page.preload() : Promise.resolve();
};
