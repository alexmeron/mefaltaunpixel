import type { ComponentType } from 'react'
import { ProgressDemo } from './demos/ProgressDemo'
import { CalendarDemo } from './demos/CalendarDemo'
import { SpinnerDemo } from './demos/SpinnerDemo'
import { ButtonDemo } from './demos/ButtonDemo'
import { DialogDemo } from './demos/DialogDemo'
import { DrawerDemo } from './demos/DrawerDemo'
import { StepperDemo } from './demos/StepperDemo'
import { AnimatedIconsDemo } from './demos/AnimatedIconsDemo'
import { FileUploadDemo } from './demos/FileUploadDemo'
import { RatingDemo } from './demos/RatingDemo'
import { CommandPaletteDemo } from './demos/CommandPaletteDemo'
import { PaginationDemo } from './demos/PaginationDemo'
import { AvatarDemo } from './demos/AvatarDemo'
import { ActivityDemo } from './demos/ActivityDemo'
import { TableDemo } from './demos/TableDemo'
import { InputDemo } from './demos/InputDemo'
import { CheckboxDemo } from './demos/CheckboxDemo';
import { SelectDemo } from './demos/SelectDemo';
import { SliderDemo } from './demos/SliderDemo'
import { SwitchDemo } from './demos/SwitchDemo'
import { TabsDemo } from './demos/TabsDemo'
import { ToastDemo } from './demos/ToastDemo'
import { TooltipDemo } from './demos/TooltipDemo'

interface DemoEntry {
  Demo: ComponentType
  /** Renders an <Inspector>, so its card gets a settings button. */
  configurable?: boolean
}

export const DEMOS: Record<string, DemoEntry> = {
  button: { Demo: ButtonDemo },
  input: { Demo: InputDemo },
  checkbox: { Demo: CheckboxDemo },
  switch: { Demo: SwitchDemo, configurable: true },
  slider: { Demo: SliderDemo, configurable: true },
  select: { Demo: SelectDemo },
  tabs: { Demo: TabsDemo, configurable: true },
  table: { Demo: TableDemo },
  tooltip: { Demo: TooltipDemo },
  calendar: { Demo: CalendarDemo },
  spinner: { Demo: SpinnerDemo },
  progress: { Demo: ProgressDemo },
  toast: { Demo: ToastDemo },
  dialog: { Demo: DialogDemo },
  drawer: { Demo: DrawerDemo },
  stepper: { Demo: StepperDemo },
  'animated-icons': { Demo: AnimatedIconsDemo },
  'file-upload': { Demo: FileUploadDemo },
  rating: { Demo: RatingDemo },
  'command-palette': { Demo: CommandPaletteDemo },
  pagination: { Demo: PaginationDemo },
  avatar: { Demo: AvatarDemo },
  activity: { Demo: ActivityDemo },
}
