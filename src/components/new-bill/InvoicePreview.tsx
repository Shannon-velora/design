import { useState } from 'react';
import { ZoomIn, ZoomOut, Search, Upload } from 'lucide-react';

export function InvoicePreview() {
  const [scale, setScale] = useState(1);

  const zoomIn = () => setScale((s) => Math.min(3, s + 0.25));
  const zoomOut = () => setScale((s) => Math.max(0.5, s - 0.25));
  const pct = Math.round(scale * 100);

  return (
    <div className="flex h-full flex-col bg-slate-100">
      {/* Zoom controls */}
      <div className="flex items-center justify-between border-b border-border bg-white px-3 py-2">
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={zoomOut}
            disabled={scale <= 0.5}
            className="flex h-7 w-7 items-center justify-center rounded text-muted-foreground hover:bg-slate-100 disabled:opacity-40"
          >
            <ZoomOut className="h-4 w-4" />
          </button>
          <span className="min-w-[3rem] text-center text-[12px] text-muted-foreground">
            {pct}%
          </span>
          <button
            type="button"
            onClick={zoomIn}
            disabled={scale >= 3}
            className="flex h-7 w-7 items-center justify-center rounded text-muted-foreground hover:bg-slate-100 disabled:opacity-40"
          >
            <ZoomIn className="h-4 w-4" />
          </button>
        </div>
        <div className="flex items-center gap-1">
          <Search className="h-3.5 w-3.5 text-muted-foreground" />
        </div>
      </div>

      {/* Invoice content */}
      <div className="flex-1 overflow-auto p-4">
        <div
          className="origin-top transition-transform duration-200"
          style={{ transform: `scale(${scale})`, transitionTimingFunction: 'ease' }}
        >
          <InvoiceMockup />
        </div>
      </div>

      {/* Upload area */}
      <div className="border-t border-border bg-white p-4">
        <div className="flex items-center justify-center gap-3 rounded-lg border-2 border-dashed border-slate-300 bg-slate-50 px-4 py-6">
          <Upload className="h-5 w-5 text-aplos-blue" />
          <div className="text-center">
            <p className="text-[13px] font-medium text-foreground">
              Add supporting attachments here
            </p>
            <p className="text-[11px] text-muted-foreground">
              PDF, JPEG, PNG, and more (Max 10MB)
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function InvoiceMockup() {
  return (
    <div className="rounded-sm bg-white shadow-md">
      <div className="p-8">
        <div className="mb-6 flex items-start justify-between">
          <h2 className="text-3xl font-bold text-[#2c5282]">INVOICE</h2>
        </div>

        <div className="mb-6 flex justify-between text-[11px] leading-relaxed text-slate-600">
          <div>
            <p className="font-semibold text-foreground">YOUR COMPANY NAME</p>
            <p>89 Your Company Street, City, State, Country</p>
            <p>123-456-7890</p>
            <p>your@companyemail.com</p>
            <p>yourwebsite.com</p>
          </div>
          <div className="text-right">
            <p className="font-semibold text-foreground">BILLED TO</p>
            <p>Your Client Name</p>
            <p>34 Your Client Street, City, State</p>
            <p>234-567-5678</p>
            <p>your@clientemail.com</p>
          </div>
        </div>

        <div className="mb-6 text-right text-[11px] leading-relaxed text-slate-600">
          <p>
            <span className="font-semibold text-foreground">Invoice No</span> :
            000001
          </p>
          <p>
            <span className="font-semibold text-foreground">Account No</span> :
            00002234
          </p>
          <p>
            <span className="font-semibold text-foreground">Issue Date</span> :
            8/15/2019
          </p>
          <p>
            <span className="font-semibold text-foreground">Due Date</span> :
            9/14/2019
          </p>
        </div>

        <table className="mb-6 w-full text-[11px]">
          <thead>
            <tr className="bg-[#2c5282] text-white">
              <th className="px-3 py-2 text-left font-semibold">
                ITEMS DESCRIPTION
              </th>
              <th className="px-3 py-2 text-center font-semibold">QTY</th>
              <th className="px-3 py-2 text-right font-semibold">UNIT PRICE</th>
              <th className="px-3 py-2 text-right font-semibold">TOTAL</th>
            </tr>
          </thead>
          <tbody>
            {[
              { desc: 'Your Product Name', sub: 'Your Product Detailed Description', qty: 2, price: 200, total: 400 },
              { desc: 'Your Product Name', sub: 'Your Product Detailed Description', qty: 3, price: 100, total: 300 },
              { desc: 'Your Product Name', sub: 'Your Product Detailed Description', qty: 3, price: 200, total: 600 },
              { desc: 'Your Product Name', sub: 'Your Product Detailed Description', qty: 3, price: 100, total: 300 },
              { desc: 'Your Product Name', sub: 'Your Product Detailed Description', qty: 2, price: 200, total: 400 },
            ].map((row, i) => (
              <tr key={i} className="border-b border-slate-200">
                <td className="px-3 py-2">
                  <div className="font-medium text-foreground">{row.desc}</div>
                  <div className="text-slate-400">{row.sub}</div>
                </td>
                <td className="px-3 py-2 text-center">{row.qty}</td>
                <td className="px-3 py-2 text-right">$ {row.price.toFixed(2)}</td>
                <td className="px-3 py-2 text-right">{row.total.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="flex justify-end">
          <div className="w-48 text-[11px]">
            <div className="flex justify-between py-1">
              <span>Sub Total</span>
              <span>$ 2,000.00</span>
            </div>
            <div className="flex justify-between py-1">
              <span>10% Tax/VAT</span>
              <span>$ 200.00</span>
            </div>
            <div className="flex justify-between py-1">
              <span>Discount</span>
              <span>($ 23.00)</span>
            </div>
          </div>
        </div>

        <div className="mt-4 flex justify-end text-[11px]">
          <button className="flex items-center gap-1 text-muted-foreground hover:text-foreground">
            Replace Bill
          </button>
        </div>
      </div>
    </div>
  );
}
