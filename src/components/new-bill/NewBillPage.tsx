import { X, Info } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { APPROVAL_WORKFLOWS } from '@/data/new-bill-options';
import { NewBillForm } from './NewBillForm';
import { InvoicePreview } from './InvoicePreview';
import { useState } from 'react';

interface NewBillPageProps {
  onClose: () => void;
}

export function NewBillPage({ onClose }: NewBillPageProps) {
  const [workflow, setWorkflow] = useState(APPROVAL_WORKFLOWS[0]);

  return (
    <div className="flex h-full flex-col">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-border bg-white px-6 py-3">
        <div className="flex items-center gap-2">
          <h1 className="text-lg font-semibold text-foreground">New Bill</h1>
          <Info className="h-4 w-4 text-aplos-blue" />
        </div>
        <button
          type="button"
          onClick={onClose}
          className="flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground hover:bg-slate-100 hover:text-foreground"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Split panes */}
      <div className="flex flex-1 min-h-0">
        {/* Left pane - form */}
        <div className="flex-1 min-w-0 overflow-y-auto border-r border-border bg-white">
          <NewBillForm />
        </div>

        {/* Right pane - invoice preview */}
        <div className="hidden w-[400px] flex-shrink-0 lg:flex lg:w-[440px] xl:w-[480px]">
          <div className="flex-1 overflow-hidden">
            <InvoicePreview />
          </div>
        </div>
      </div>

      {/* Sticky footer */}
      <div className="flex items-center justify-between border-t border-border bg-white px-6 py-3 shadow-[0_-2px_6px_rgba(0,0,0,0.04)]">
        <button
          type="button"
          onClick={onClose}
          className="text-[13px] font-medium text-foreground hover:text-muted-foreground"
        >
          Cancel
        </button>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 text-[13px] text-muted-foreground">
            <Info className="h-3.5 w-3.5" />
            <span className="font-medium">Approval Workflow:</span>
          </div>
          <select
            value={workflow}
            onChange={(e) => setWorkflow(e.target.value)}
            className="h-8 rounded-md border border-border bg-white px-3 text-[13px] text-foreground focus:outline-none focus:ring-2 focus:ring-aplos-blue/20 focus:border-aplos-blue"
          >
            {APPROVAL_WORKFLOWS.map((w) => (
              <option key={w} value={w}>
                {w}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            className="text-[13px]"
            onClick={() => {}}
          >
            Save Draft
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="text-[13px]"
            onClick={() => {}}
          >
            Save Bill
          </Button>
          <Button
            size="sm"
            className="bg-aplos-blue text-[13px] hover:bg-aplos-blue/90"
            onClick={() => {}}
          >
            Save &amp; Add New
          </Button>
        </div>
      </div>
    </div>
  );
}
