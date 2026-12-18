export default function Toast({ msg }: { msg: string }) {
  if (!msg) return null;
  return <div role="status" className="fixed inset-x-0 bottom-24 z-30 mx-auto w-fit rounded-xl border border-slate-400/40 bg-slate-900/95 px-4 py-2 text-sm font-semibold shadow-lg">{msg}</div>;
}
