import { useState } from 'react';
import { CATEGORIES, TERMS } from '@/data/new-bill-options';
import { VENDORS } from '@/data/filter-options';
import { DatePickerField } from './DatePickerField';
import { LineItemsTable } from './LineItemsTable';
import { RecurringSection } from './RecurringSection';

export function NewBillForm() {
  const [category, setCategory] = useState('Rent');
  const [vendor, setVendor] = useState('ABC Agency');
  const [refNumber, setRefNumber] = useState('3i483XX');
  const [billAmount, setBillAmount] = useState('2,177.00');
  const [billDate, setBillDate] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [terms, setTerms] = useState('No terms (manual)');
  const [memo, setMemo] = useState('Memo about bill details.');

  const [recurringEnabled, setRecurringEnabled] = useState(true);
  const [recurringName, setRecurringName] = useState('Monthly Operations');
  const [recurringSchedule, setRecurringSchedule] = useState('Monthly');
  const [recurringDetail, setRecurringDetail] = useState('Monday');

  const handleAmountBlur = () => {
    const num = parseFloat(billAmount.replace(/[^0-9.]/g, ''));
    if (!isNaN(num)) {
      setBillAmount(
        new Intl.NumberFormat('en-US', {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        }).format(num)
      );
    }
  };

  return (
    <div className="space-y-6 p-6">
      <div>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="h-10 w-full rounded-md border border-border bg-white px-3 text-[13px] text-foreground focus:outline-none focus:ring-2 focus:ring-aplos-blue/20 focus:border-aplos-blue"
        >
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="mb-1.5 block text-[13px] font-medium text-foreground">
            Vendor <span className="text-destructive">*</span>
          </label>
          <select
            value={vendor}
            onChange={(e) => setVendor(e.target.value)}
            className="h-9 w-full rounded-md border border-border bg-white px-3 text-[13px] text-foreground focus:outline-none focus:ring-2 focus:ring-aplos-blue/20 focus:border-aplos-blue"
          >
            <option value="">Select vendor...</option>
            {VENDORS.map((v) => (
              <option key={v} value={v}>
                {v}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-1.5 block text-[13px] font-medium text-foreground">
            Reference #
          </label>
          <input
            type="text"
            value={refNumber}
            onChange={(e) => setRefNumber(e.target.value)}
            placeholder="3i483XX"
            className="h-9 w-full rounded-md border border-border bg-white px-3 text-[13px] text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-aplos-blue/20 focus:border-aplos-blue"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="mb-1.5 block text-[13px] font-medium text-foreground">
            Bill Amount
          </label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[13px] text-muted-foreground">
              $
            </span>
            <input
              type="text"
              value={billAmount}
              onChange={(e) => setBillAmount(e.target.value)}
              onBlur={handleAmountBlur}
              placeholder="0.00"
              className="h-9 w-full rounded-md border border-border bg-white pl-7 pr-3 text-[13px] text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-aplos-blue/20 focus:border-aplos-blue"
            />
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-[13px] font-medium text-foreground">
            Bill Date
          </label>
          <DatePickerField value={billDate} onChange={setBillDate} />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="mb-1.5 block text-[13px] font-medium text-foreground">
            Terms <span className="text-destructive">*</span>
          </label>
          <select
            value={terms}
            onChange={(e) => setTerms(e.target.value)}
            className="h-9 w-full rounded-md border border-border bg-white px-3 text-[13px] text-foreground focus:outline-none focus:ring-2 focus:ring-aplos-blue/20 focus:border-aplos-blue"
          >
            {TERMS.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-1.5 block text-[13px] font-medium text-foreground">
            Due Date
          </label>
          <DatePickerField value={dueDate} onChange={setDueDate} />
        </div>
      </div>

      <div>
        <label className="mb-1.5 block text-[13px] font-medium text-foreground">
          Memo
        </label>
        <textarea
          value={memo}
          onChange={(e) => setMemo(e.target.value)}
          placeholder="Memo about bill details."
          rows={3}
          className="w-full rounded-md border border-border bg-white px-3 py-2 text-[13px] text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-aplos-blue/20 focus:border-aplos-blue resize-none"
        />
      </div>

      <div className="border-t border-border" />

      <LineItemsTable />

      <div className="border-t border-border" />

      <RecurringSection
        enabled={recurringEnabled}
        onEnabledChange={setRecurringEnabled}
        name={recurringName}
        onNameChange={setRecurringName}
        schedule={recurringSchedule}
        onScheduleChange={setRecurringSchedule}
        scheduleDetail={recurringDetail}
        onScheduleDetailChange={setRecurringDetail}
      />
    </div>
  );
}
