export * from './components/Button'
export * from './components/Switch'
export * from './components/Slider'
export * from './components/Tabs'
export * from './components/Select'
export * from './components/Checkbox'
export { default as scope } from './scope.module.css'
export * from './components/Tooltip'
export * from './components/Input'
export * from './components/Toast'
export * from './components/Dialog'
export * from './components/Drawer'
export * from './components/Stepper'
export * from './components/DataTable'
export * from './components/Calendar'
export * from './components/Spinner'
export * from './components/Progress'
export * from './components/AnimatedIcons'
export * from './components/FileUpload'
export * from './components/Rating'
export * from './components/CommandPalette'
export * from './components/Pagination'
export * from './components/Avatar'
export * from './components/Activity'
export { MotionProvider } from './foundations/MotionProvider'
export { useMotionMode, STANDARD_MOTION } from './foundations/motionMode'
export type { MotionMode } from './foundations/motionMode'
export { MagmaRootContext } from './foundations/rootContext'
export * from './aliases'
// Explicit exports win over the `export *` above, so these old names resolve to the deprecated aliases.
export {
  MagmaActivity,
  MagmaAvatar,
  MagmaAvatarGroup,
  MagmaCalendar,
  MagmaCommandPalette,
  MagmaDataTable,
  MagmaDialog,
  MagmaDrawer,
  MagmaInput,
  MagmaPagination,
  MagmaProgress,
  MagmaRating,
  MagmaSelect,
  MagmaSpinner,
  MagmaStepper,
  MagmaToastProvider,
  useMagmaToast,
  MagmaTooltip,
} from './deprecated'
export type {
  MagmaActivityProps,
  MagmaActivityAppearance,
  MagmaActivityVariant,
  MagmaAvatarProps,
  MagmaAvatarGroupProps,
  MagmaAvatarContent,
  MagmaAvatarPerson,
  MagmaAvatarSize,
  MagmaAvatarStatus,
  MagmaCalendarProps,
  MagmaCommandPaletteProps,
  MagmaCommand,
  MagmaCommandPaletteLabels,
  MagmaDataTableProps,
  MagmaDialogApi,
  MagmaDialogProps,
  MagmaDialogVariant,
  MagmaDrawerApi,
  MagmaDrawerProps,
  MagmaDrawerVariant,
  MagmaInputProps,
  MagmaInputLabelMode,
  MagmaInputSize,
  MagmaInputState,
  MagmaPaginationLabels,
  MagmaPaginationProps,
  MagmaPaginationVariant,
  MagmaProgressProps,
  MagmaRatingProps,
  MagmaRatingColor,
  MagmaRatingSize,
  MagmaRatingVariant,
  MagmaSelectProps,
  MagmaSelectOption,
  MagmaSelectPhysics,
  MagmaSelectPreset,
  MagmaSelectSize,
  MagmaSelectVariant,
  MagmaSpinnerProps,
  MagmaStepperProps,
  MagmaStepperSize,
  MagmaToastOptions,
  MagmaToastProviderProps,
  MagmaToastVariant,
  MagmaTooltipProps,
  MagmaTooltipPhysics,
  MagmaTooltipPreset,
  MagmaTooltipTool,
  MagmaTooltipVariant,
} from './deprecated'
