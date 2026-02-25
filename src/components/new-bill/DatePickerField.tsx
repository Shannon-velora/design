import { useState } from 'react';
import { format } from 'date-fns';
import { Calendar as CalendarIcon } from 'lucide-react';
import { Calendar } from '@/components/ui/calendar';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';

interface DatePickerFieldProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export function DatePickerField({
  value,
  onChange,
  placeholder = 'MM/DD/YYYY',
}: DatePickerFieldProps) {
  const [open, setOpen] = useState(false);
  const date = value ? new Date(value) : undefined;

  const handleSelect = (selectedDate: Date | undefined) => {
    if (selectedDate) {
      onChange(format(selectedDate, 'yyyy-MM-dd'));
    }
    setOpen(false);
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          type="button"
          className="flex h-9 w-full items-center gap-2 rounded-md border border-border bg-white px-3 text-[13px] text-foreground transition-colors hover:border-slate-400 focus:outline-none focus:ring-2 focus:ring-aplos-blue/20 focus:border-aplos-blue"
        >
          <CalendarIcon className="h-3.5 w-3.5 text-muted-foreground" />
          <span className={value ? '' : 'text-muted-foreground'}>
            {date ? format(date, 'MM/dd/yyyy') : placeholder}
          </span>
        </button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0" align="start">
        <Calendar mode="single" selected={date} onSelect={handleSelect} />
      </PopoverContent>
    </Popover>
  );
}
