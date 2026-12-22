/**
 * Canonical names. Every component is exported without the `Magma` prefix; the prefixed names stay as aliases so
 * existing code keeps working. `Select` is the compact popover select; the liquid one is `LiquidSelect`.
 */
export {
  MagmaActivity as Activity, MagmaAvatar as Avatar, MagmaAvatarGroup as AvatarGroup, MagmaCalendar as Calendar,
  MagmaCommandPalette as CommandPalette, MagmaDataTable as DataTable, MagmaDialog as Dialog, MagmaDrawer as Drawer,
  MagmaInput as Input, MagmaPagination as Pagination, MagmaProgress as Progress, MagmaRating as Rating,
  MagmaSelect as LiquidSelect, MagmaSpinner as Spinner, MagmaStepper as Stepper, MagmaToastProvider as ToastProvider,
  MagmaTooltip as Tooltip, useMagmaToast as useToast,
} from './index'
export type {
  MagmaActivityProps as ActivityProps, MagmaAvatarProps as AvatarProps, MagmaAvatarGroupProps as AvatarGroupProps,
  MagmaCalendarProps as CalendarProps, MagmaCommandPaletteProps as CommandPaletteProps, MagmaDataTableProps as DataTableProps,
  MagmaDialogProps as DialogProps, MagmaDrawerProps as DrawerProps, MagmaInputProps as InputProps,
  MagmaPaginationProps as PaginationProps, MagmaProgressProps as ProgressProps, MagmaRatingProps as RatingProps,
  MagmaSelectProps as LiquidSelectProps, MagmaSpinnerProps as SpinnerProps, MagmaStepperProps as StepperProps,
  MagmaToastProviderProps as ToastProviderProps, MagmaTooltipProps as TooltipProps,
} from './index'
