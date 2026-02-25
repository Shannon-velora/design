import { useState } from 'react';
import { Plus, Trash2, ChevronsUpDown, ChevronUp, ChevronDown, Square } from 'lucide-react';
import { FUNDS, ACCOUNTS, TAGS } from '@/data/filter-options';

interface LineItem {
  id: string;
  fundId: string;
  accountId: string;
  description: string;
  percent: string;
  amount: string;
  tags: string[];
}

function createEmptyRow(): LineItem {
  return {
    id: crypto.randomUUID(),
    fundId: '',
    accountId: '',
    description: '',
    percent: '',
    amount: '',
    tags: [],
  };
}

export function LineItemsTable() {
  const [rows, setRows] = useState<LineItem[]>([
    {
      id: crypto.randomUUID(),
      fundId: 'f1',
      accountId: '3000 - General Fund',
      description: 'Monthly bill',
      percent: '60',
      amount: '1000.00',
      tags: [],
    },
  ]);

  const [collapsed, setCollapsed] = useState(false);

  const updateRow = (id: string, field: keyof LineItem, value: string | string[]) => {
    setRows((prev) =>
      prev.map((r) => (r.id === id ? { ...r, [field]: value } : r))
    );
  };

  const removeRow = (id: string) => {
    setRows((prev) => prev.filter((r) => r.id !== id));
  };

  const addRow = () => {
    setRows((prev) => [...prev, createEmptyRow()]);
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-end">
        <button
          type="button"
          onClick={() => setCollapsed(!collapsed)}
          className="flex items-center gap-1 text-[12px] text-muted-foreground hover:text-foreground"
        >
          <ChevronsUpDown className="h-3.5 w-3.5" />
          {collapsed ? 'Expand All' : 'Collapse All'}
        </button>
      </div>

      {!collapsed && (
        <>
          {rows.map((row, index) => (
            <div
              key={row.id}
              className="space-y-3 rounded-lg border border-border bg-white p-4"
            >
              <div className="grid grid-cols-[1fr_1fr_1.5fr] gap-3">
                <div>
                  <label className="mb-1 block text-[12px] font-medium text-muted-foreground">
                    Funds <span className="text-destructive">*</span>
                  </label>
                  <select
                    value={row.fundId}
                    onChange={(e) => updateRow(row.id, 'fundId', e.target.value)}
                    className="h-8 w-full rounded-md border border-border bg-white px-2 text-[13px] text-foreground focus:outline-none focus:ring-2 focus:ring-aplos-blue/20 focus:border-aplos-blue"
                  >
                    <option value="">Select Fund</option>
                    {FUNDS.map((f) => (
                      <option key={f.id} value={f.id}>
                        {f.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-[12px] font-medium text-muted-foreground">
                    Account <span className="text-destructive">*</span>
                  </label>
                  <select
                    value={row.accountId}
                    onChange={(e) => updateRow(row.id, 'accountId', e.target.value)}
                    className="h-8 w-full rounded-md border border-border bg-white px-2 text-[13px] text-foreground focus:outline-none focus:ring-2 focus:ring-aplos-blue/20 focus:border-aplos-blue"
                  >
                    <option value="">General Account</option>
                    {ACCOUNTS.map((a) => (
                      <option key={a} value={a}>
                        {a}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-[12px] font-medium text-muted-foreground">
                    Line Description
                  </label>
                  <input
                    type="text"
                    value={row.description}
                    onChange={(e) =>
                      updateRow(row.id, 'description', e.target.value)
                    }
                    placeholder="Monthly bill"
                    className="h-8 w-full rounded-md border border-border bg-white px-2 text-[13px] text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-aplos-blue/20 focus:border-aplos-blue"
                  />
                </div>
              </div>

              <div className="flex items-end gap-3">
                <div className="w-20">
                  <label className="mb-1 block text-[12px] font-medium text-muted-foreground">
                    %
                  </label>
                  <input
                    type="number"
                    value={row.percent}
                    onChange={(e) =>
                      updateRow(row.id, 'percent', e.target.value)
                    }
                    placeholder="100"
                    min={0}
                    max={100}
                    className="h-8 w-full rounded-md border border-border bg-white px-2 text-center text-[13px] text-foreground focus:outline-none focus:ring-2 focus:ring-aplos-blue/20 focus:border-aplos-blue"
                  />
                </div>

                <span className="pb-1.5 text-[12px] text-muted-foreground">
                  or
                </span>

                <div className="w-36">
                  <label className="mb-1 flex items-center gap-1 text-[12px] font-medium text-muted-foreground">
                    Amount <Square className="h-3 w-3" />
                  </label>
                  <div className="relative">
                    <span className="absolute left-2 top-1/2 -translate-y-1/2 text-[13px] text-muted-foreground">
                      $
                    </span>
                    <input
                      type="text"
                      value={row.amount}
                      onChange={(e) =>
                        updateRow(row.id, 'amount', e.target.value)
                      }
                      placeholder="0.00"
                      className="h-8 w-full rounded-md border border-border bg-white pl-5 pr-2 text-[13px] text-foreground focus:outline-none focus:ring-2 focus:ring-aplos-blue/20 focus:border-aplos-blue"
                    />
                  </div>
                </div>

                <div className="flex items-center gap-0.5">
                  <div className="flex flex-col">
                    <button
                      type="button"
                      onClick={() => {
                        if (index === 0) return;
                        setRows((prev) => {
                          const next = [...prev];
                          [next[index - 1], next[index]] = [next[index], next[index - 1]];
                          return next;
                        });
                      }}
                      disabled={index === 0}
                      className="flex h-4 w-5 items-center justify-center text-muted-foreground hover:text-foreground disabled:opacity-30"
                    >
                      <ChevronUp className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (index === rows.length - 1) return;
                        setRows((prev) => {
                          const next = [...prev];
                          [next[index], next[index + 1]] = [next[index + 1], next[index]];
                          return next;
                        });
                      }}
                      disabled={index === rows.length - 1}
                      className="flex h-4 w-5 items-center justify-center text-muted-foreground hover:text-foreground disabled:opacity-30"
                    >
                      <ChevronDown className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeRow(row.id)}
                    disabled={rows.length <= 1}
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-muted-foreground hover:bg-slate-100 hover:text-destructive disabled:opacity-30"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {Array.from({ length: Math.min(5, TAGS.length) }).map(
                  (_, tagIdx) => (
                    <div key={tagIdx}>
                      <label className="mb-1 block text-[12px] font-medium text-muted-foreground">
                        Tags {tagIdx + 1}
                      </label>
                      <select className="h-8 w-28 rounded-md border border-border bg-white px-2 text-[12px] text-foreground focus:outline-none focus:ring-2 focus:ring-aplos-blue/20 focus:border-aplos-blue">
                        <option value="">Select Tags</option>
                        {TAGS.map((t) => (
                          <option key={t.id} value={t.id}>
                            {t.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  )
                )}
                {index === 0 && (
                  <span className="mt-5 text-[12px] text-muted-foreground">
                    990 *
                  </span>
                )}
              </div>
            </div>
          ))}

          <button
            type="button"
            onClick={addRow}
            className="flex items-center gap-1.5 text-[13px] font-medium text-foreground hover:text-aplos-blue"
          >
            <Plus className="h-3.5 w-3.5" />
            Add Row
          </button>
        </>
      )}
    </div>
  );
}
