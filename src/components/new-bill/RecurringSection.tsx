import { Checkbox } from '@/components/ui/checkbox';
import {
  RECURRING_NAMES,
  SCHEDULES,
  SCHEDULE_DETAILS,
} from '@/data/new-bill-options';

interface RecurringSectionProps {
  enabled: boolean;
  onEnabledChange: (enabled: boolean) => void;
  name: string;
  onNameChange: (name: string) => void;
  schedule: string;
  onScheduleChange: (schedule: string) => void;
  scheduleDetail: string;
  onScheduleDetailChange: (detail: string) => void;
}

export function RecurringSection({
  enabled,
  onEnabledChange,
  name,
  onNameChange,
  schedule,
  onScheduleChange,
  scheduleDetail,
  onScheduleDetailChange,
}: RecurringSectionProps) {
  const detailOptions =
    SCHEDULE_DETAILS[schedule.toLowerCase()] ?? [];

  return (
    <div className="space-y-4">
      <label className="flex items-center gap-2 cursor-pointer">
        <Checkbox
          checked={enabled}
          onCheckedChange={(checked) => onEnabledChange(!!checked)}
        />
        <span className="text-[13px] font-medium text-foreground">
          Make this a Recurring Bill
        </span>
      </label>

      {enabled && (
        <div className="grid grid-cols-3 gap-4">
          <div>
            <label className="mb-1.5 block text-[13px] font-medium text-foreground">
              Name <span className="text-destructive">*</span>
            </label>
            <select
              value={name}
              onChange={(e) => onNameChange(e.target.value)}
              className="h-9 w-full rounded-md border border-border bg-white px-3 text-[13px] text-foreground focus:outline-none focus:ring-2 focus:ring-aplos-blue/20 focus:border-aplos-blue"
            >
              <option value="">Select...</option>
              {RECURRING_NAMES.map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-[13px] font-medium text-foreground">
              Schedule <span className="text-destructive">*</span>
            </label>
            <select
              value={schedule}
              onChange={(e) => {
                onScheduleChange(e.target.value);
                onScheduleDetailChange('');
              }}
              className="h-9 w-full rounded-md border border-border bg-white px-3 text-[13px] text-foreground focus:outline-none focus:ring-2 focus:ring-aplos-blue/20 focus:border-aplos-blue"
            >
              <option value="">Select...</option>
              {SCHEDULES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-[13px] font-medium text-foreground">
              Schedule Detail <span className="text-destructive">*</span>
            </label>
            <select
              value={scheduleDetail}
              onChange={(e) => onScheduleDetailChange(e.target.value)}
              className="h-9 w-full rounded-md border border-border bg-white px-3 text-[13px] text-foreground focus:outline-none focus:ring-2 focus:ring-aplos-blue/20 focus:border-aplos-blue"
              disabled={!schedule}
            >
              <option value="">Select...</option>
              {detailOptions.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>
        </div>
      )}
    </div>
  );
}
