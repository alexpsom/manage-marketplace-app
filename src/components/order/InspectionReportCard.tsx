import { AlertTriangle, ShieldAlert, ShieldCheck } from 'lucide-react';
import type { InspectionReport, Listing } from '@/types';

interface InspectionReportCardProps {
  report: InspectionReport;
  listing: Listing;
}

function DataRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-1 border-t border-slate-800 py-3 first:border-t-0 first:pt-0">
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">{label}</p>
      <p className="text-sm leading-relaxed text-slate-100">{value || 'Not recorded yet'}</p>
    </div>
  );
}

export default function InspectionReportCard({ report, listing }: InspectionReportCardProps) {
  const matches = report.verdict === 'matches';

  return (
    <section aria-label="Digital inspection report" className="animate-fade-up overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/70">
      <div className="flex items-center justify-between border-b border-slate-800 px-5 py-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-300">Digital inspection report</p>
          <p className="mt-1 text-sm text-slate-300">Declared: {listing.declared_condition}</p>
        </div>
      </div>

      <div className="p-5">
        <div
          className={`flex items-start gap-3 rounded-2xl border p-4 ${
            matches ? 'border-emerald-400/40 bg-emerald-400/10' : 'border-rose-400/40 bg-rose-400/10'
          }`}
        >
          {matches ? (
            <ShieldCheck className="mt-0.5 h-6 w-6 shrink-0 text-emerald-300" />
          ) : (
            <ShieldAlert className="mt-0.5 h-6 w-6 shrink-0 text-rose-300" />
          )}
          <div>
            <p className={`text-sm font-bold tracking-wide ${matches ? 'text-emerald-200' : 'text-rose-200'}`}>
              {matches ? 'MATCHES LISTING' : 'CONDITION MISMATCH DISCOVERED'}
            </p>
            <p className="mt-1 text-sm leading-relaxed text-slate-300">
              {matches
                ? 'Physical inspection confirms the declared condition and authenticity.'
                : 'The inspection found defects the seller did not declare in the listing.'}
            </p>
          </div>
        </div>

        {!matches && report.discovered_defects.length > 0 && (
          <ul className="mt-4 space-y-2">
            {report.discovered_defects.map((defect) => (
              <li key={defect} className="flex items-start gap-2 text-sm text-rose-100">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-rose-300" />
                {defect}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-5">
          {report.photos.length > 0 ? (
            <div className="grid grid-cols-2 gap-2">
              {report.photos.map((photo) => (
                <figure key={photo.url} className="relative overflow-hidden rounded-2xl bg-slate-800">
                  <img src={photo.url} alt={photo.label} loading="lazy" className="aspect-square w-full object-cover" />
                  <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 to-transparent px-3 pb-2 pt-6 text-xs font-semibold text-slate-50">
                    {photo.label}
                  </figcaption>
                </figure>
              ))}
            </div>
          ) : (
            <p className="rounded-2xl border border-dashed border-slate-700 p-4 text-center text-sm text-slate-400">
              Inspection photos will appear here once the check is complete.
            </p>
          )}
        </div>

        <div className="mt-5">
          {report.battery_health_pct !== null && (
            <div className="border-b border-slate-800 pb-4">
              <div className="flex items-center justify-between text-sm">
                <p className="font-semibold text-slate-100">Battery health</p>
                <p className="font-bold text-slate-50">{report.battery_health_pct}%</p>
              </div>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-800">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-gold-500 to-gold-300 transition-all duration-700"
                  style={{ width: `${report.battery_health_pct}%` }}
                />
              </div>
            </div>
          )}
          <DataRow label="Surface condition" value={report.surface_condition} />
          <DataRow label="Authenticity check" value={report.authenticity_check} />
          <DataRow label="Inspector note" value={report.inspector_note} />
        </div>
      </div>
    </section>
  );
}
