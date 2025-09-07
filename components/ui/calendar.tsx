'use client'

import * as React from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { DayPicker, type DayPickerProps } from 'react-day-picker'
import { cn } from './utils'
import { buttonVariants } from './button'

type CalendarProps = DayPickerProps & {
  disablePast?: boolean
}

export function Calendar({
  className,
  classNames,
  components,
  showOutsideDays = false,
  defaultMonth,
  disablePast = true,
  ...props
}: CalendarProps) {
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      defaultMonth={defaultMonth ?? new Date()}
      disabled={
        props.disabled ??
        (disablePast ? (date: Date) => date < today : undefined)
      }
      classNames={{
        months: 'flex flex-col sm:flex-row gap-4',
        month: 'space-y-4 w-full',
        caption: 'flex justify-between items-center font-medium text-base',
        caption_label: 'text-sm font-semibold',
        nav: 'flex items-center gap-1',
        nav_button: cn(buttonVariants({ variant: 'outline' }), 'h-7 w-7 p-0'),
        table: 'w-full border-collapse',
        head_row: 'grid grid-cols-7 text-center',
        head_cell: 'text-muted-foreground py-1 text-[0.8rem]',
        row: 'grid grid-cols-7 gap-1',
        cell: 'p-0 text-center',
        day: cn(buttonVariants({ variant: 'ghost' }), 'h-9 w-9 p-0 font-normal'),
        day_selected: 'bg-emerald-600 text-white rounded-md',
        day_today: 'bg-emerald-100 text-emerald-800 rounded-md',
        day_outside: 'text-muted-foreground opacity-50',
        day_disabled: 'text-muted-foreground opacity-50 cursor-not-allowed',
        ...classNames,
      }}
      components={{
        PreviousMonthButton: (props) => (
          <button
            {...props}
            className={cn(
              buttonVariants({ variant: 'outline' }),
              'h-7 w-7 p-0'
            )}
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
        ),
        NextMonthButton: (props) => (
          <button
            {...props}
            className={cn(
              buttonVariants({ variant: 'outline' }),
              'h-7 w-7 p-0'
            )}
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        ),
        ...components,
      }}
      {...props}
    />
  )
}

export default Calendar
