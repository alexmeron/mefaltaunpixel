/**
 * The `Magma`-prefixed names, kept for existing code. Each one is the canonical component under its old name and is
 * flagged `@deprecated`; they are removed in 1.0. Use the unprefixed names from `aliases.ts` instead.
 */
import {
  Activity,
  Avatar,
  AvatarGroup,
  Calendar,
  CommandPalette,
  DataTable,
  Dialog,
  Drawer,
  Input,
  Pagination,
  Progress,
  Rating,
  LiquidSelect,
  Spinner,
  Stepper,
  ToastProvider,
  useToast,
  Tooltip,
} from './aliases'
import type {
  ActivityProps,
  ActivityAppearance,
  ActivityVariant,
  AvatarProps,
  AvatarGroupProps,
  AvatarContent,
  AvatarPerson,
  AvatarSize,
  AvatarStatus,
  CalendarProps,
  CommandPaletteProps,
  Command,
  CommandPaletteLabels,
  DataTableProps,
  DialogApi,
  DialogProps,
  DialogVariant,
  DrawerApi,
  DrawerProps,
  DrawerVariant,
  InputProps,
  InputLabelMode,
  InputSize,
  InputState,
  PaginationLabels,
  PaginationProps,
  PaginationVariant,
  ProgressProps,
  RatingProps,
  RatingColor,
  RatingSize,
  RatingVariant,
  LiquidSelectProps,
  LiquidSelectOption,
  LiquidSelectPhysics,
  LiquidSelectPreset,
  LiquidSelectSize,
  LiquidSelectVariant,
  SpinnerProps,
  StepperProps,
  StepperSize,
  ToastOptions,
  ToastProviderProps,
  ToastVariant,
  TooltipProps,
  TooltipPhysics,
  TooltipPreset,
  TooltipTool,
  TooltipVariant,
} from './aliases'

/** @deprecated Use `Activity`. Removed in 1.0. */
export const MagmaActivity = Activity
/** @deprecated Use `Avatar`. Removed in 1.0. */
export const MagmaAvatar = Avatar
/** @deprecated Use `AvatarGroup`. Removed in 1.0. */
export const MagmaAvatarGroup = AvatarGroup
/** @deprecated Use `Calendar`. Removed in 1.0. */
export const MagmaCalendar = Calendar
/** @deprecated Use `CommandPalette`. Removed in 1.0. */
export const MagmaCommandPalette = CommandPalette
/** @deprecated Use `DataTable`. Removed in 1.0. */
export const MagmaDataTable = DataTable
/** @deprecated Use `Dialog`. Removed in 1.0. */
export const MagmaDialog = Dialog
/** @deprecated Use `Drawer`. Removed in 1.0. */
export const MagmaDrawer = Drawer
/** @deprecated Use `Input`. Removed in 1.0. */
export const MagmaInput = Input
/** @deprecated Use `Pagination`. Removed in 1.0. */
export const MagmaPagination = Pagination
/** @deprecated Use `Progress`. Removed in 1.0. */
export const MagmaProgress = Progress
/** @deprecated Use `Rating`. Removed in 1.0. */
export const MagmaRating = Rating
/** @deprecated Use `LiquidSelect`. Removed in 1.0. */
export const MagmaSelect = LiquidSelect
/** @deprecated Use `Spinner`. Removed in 1.0. */
export const MagmaSpinner = Spinner
/** @deprecated Use `Stepper`. Removed in 1.0. */
export const MagmaStepper = Stepper
/** @deprecated Use `ToastProvider`. Removed in 1.0. */
export const MagmaToastProvider = ToastProvider
/** @deprecated Use `useToast`. Removed in 1.0. */
export const useMagmaToast = useToast
/** @deprecated Use `Tooltip`. Removed in 1.0. */
export const MagmaTooltip = Tooltip
/** @deprecated Use `ActivityProps`. Removed in 1.0. */
export type MagmaActivityProps = ActivityProps
/** @deprecated Use `ActivityAppearance`. Removed in 1.0. */
export type MagmaActivityAppearance = ActivityAppearance
/** @deprecated Use `ActivityVariant`. Removed in 1.0. */
export type MagmaActivityVariant = ActivityVariant
/** @deprecated Use `AvatarProps`. Removed in 1.0. */
export type MagmaAvatarProps = AvatarProps
/** @deprecated Use `AvatarGroupProps`. Removed in 1.0. */
export type MagmaAvatarGroupProps = AvatarGroupProps
/** @deprecated Use `AvatarContent`. Removed in 1.0. */
export type MagmaAvatarContent = AvatarContent
/** @deprecated Use `AvatarPerson`. Removed in 1.0. */
export type MagmaAvatarPerson = AvatarPerson
/** @deprecated Use `AvatarSize`. Removed in 1.0. */
export type MagmaAvatarSize = AvatarSize
/** @deprecated Use `AvatarStatus`. Removed in 1.0. */
export type MagmaAvatarStatus = AvatarStatus
/** @deprecated Use `CalendarProps`. Removed in 1.0. */
export type MagmaCalendarProps = CalendarProps
/** @deprecated Use `CommandPaletteProps`. Removed in 1.0. */
export type MagmaCommandPaletteProps = CommandPaletteProps
/** @deprecated Use `Command`. Removed in 1.0. */
export type MagmaCommand = Command
/** @deprecated Use `CommandPaletteLabels`. Removed in 1.0. */
export type MagmaCommandPaletteLabels = CommandPaletteLabels
/** @deprecated Use `DataTableProps`. Removed in 1.0. */
export type MagmaDataTableProps<T extends { id: number }> = DataTableProps<T>
/** @deprecated Use `DialogApi`. Removed in 1.0. */
export type MagmaDialogApi = DialogApi
/** @deprecated Use `DialogProps`. Removed in 1.0. */
export type MagmaDialogProps = DialogProps
/** @deprecated Use `DialogVariant`. Removed in 1.0. */
export type MagmaDialogVariant = DialogVariant
/** @deprecated Use `DrawerApi`. Removed in 1.0. */
export type MagmaDrawerApi = DrawerApi
/** @deprecated Use `DrawerProps`. Removed in 1.0. */
export type MagmaDrawerProps = DrawerProps
/** @deprecated Use `DrawerVariant`. Removed in 1.0. */
export type MagmaDrawerVariant = DrawerVariant
/** @deprecated Use `InputProps`. Removed in 1.0. */
export type MagmaInputProps = InputProps
/** @deprecated Use `InputLabelMode`. Removed in 1.0. */
export type MagmaInputLabelMode = InputLabelMode
/** @deprecated Use `InputSize`. Removed in 1.0. */
export type MagmaInputSize = InputSize
/** @deprecated Use `InputState`. Removed in 1.0. */
export type MagmaInputState = InputState
/** @deprecated Use `PaginationLabels`. Removed in 1.0. */
export type MagmaPaginationLabels = PaginationLabels
/** @deprecated Use `PaginationProps`. Removed in 1.0. */
export type MagmaPaginationProps = PaginationProps
/** @deprecated Use `PaginationVariant`. Removed in 1.0. */
export type MagmaPaginationVariant = PaginationVariant
/** @deprecated Use `ProgressProps`. Removed in 1.0. */
export type MagmaProgressProps = ProgressProps
/** @deprecated Use `RatingProps`. Removed in 1.0. */
export type MagmaRatingProps = RatingProps
/** @deprecated Use `RatingColor`. Removed in 1.0. */
export type MagmaRatingColor = RatingColor
/** @deprecated Use `RatingSize`. Removed in 1.0. */
export type MagmaRatingSize = RatingSize
/** @deprecated Use `RatingVariant`. Removed in 1.0. */
export type MagmaRatingVariant = RatingVariant
/** @deprecated Use `LiquidSelectProps`. Removed in 1.0. */
export type MagmaSelectProps = LiquidSelectProps
/** @deprecated Use `LiquidSelectOption`. Removed in 1.0. */
export type MagmaSelectOption = LiquidSelectOption
/** @deprecated Use `LiquidSelectPhysics`. Removed in 1.0. */
export type MagmaSelectPhysics = LiquidSelectPhysics
/** @deprecated Use `LiquidSelectPreset`. Removed in 1.0. */
export type MagmaSelectPreset = LiquidSelectPreset
/** @deprecated Use `LiquidSelectSize`. Removed in 1.0. */
export type MagmaSelectSize = LiquidSelectSize
/** @deprecated Use `LiquidSelectVariant`. Removed in 1.0. */
export type MagmaSelectVariant = LiquidSelectVariant
/** @deprecated Use `SpinnerProps`. Removed in 1.0. */
export type MagmaSpinnerProps = SpinnerProps
/** @deprecated Use `StepperProps`. Removed in 1.0. */
export type MagmaStepperProps = StepperProps
/** @deprecated Use `StepperSize`. Removed in 1.0. */
export type MagmaStepperSize = StepperSize
/** @deprecated Use `ToastOptions`. Removed in 1.0. */
export type MagmaToastOptions = ToastOptions
/** @deprecated Use `ToastProviderProps`. Removed in 1.0. */
export type MagmaToastProviderProps = ToastProviderProps
/** @deprecated Use `ToastVariant`. Removed in 1.0. */
export type MagmaToastVariant = ToastVariant
/** @deprecated Use `TooltipProps`. Removed in 1.0. */
export type MagmaTooltipProps = TooltipProps
/** @deprecated Use `TooltipPhysics`. Removed in 1.0. */
export type MagmaTooltipPhysics = TooltipPhysics
/** @deprecated Use `TooltipPreset`. Removed in 1.0. */
export type MagmaTooltipPreset = TooltipPreset
/** @deprecated Use `TooltipTool`. Removed in 1.0. */
export type MagmaTooltipTool = TooltipTool
/** @deprecated Use `TooltipVariant`. Removed in 1.0. */
export type MagmaTooltipVariant = TooltipVariant
