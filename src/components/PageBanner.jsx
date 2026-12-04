// Dark banner at the top of inner pages (try, guides, about).
export default function PageBanner({ icon: Icon, title, text, children }) {
  return (
    <section className="band-bg relative isolate overflow-hidden text-white">
      <div aria-hidden className="dotgrid absolute inset-0 -z-10 opacity-30 [mask-image:linear-gradient(to_bottom,#000,transparent)]" />
      <div aria-hidden className="absolute -right-10 -top-16 -z-10 h-56 w-56 rounded-full bg-aqua-500/25 blur-3xl" />
      <div className="wrap py-14 sm:py-20">
        {Icon && <span className="mb-5 grid h-14 w-14 place-items-center rounded-2xl bg-marker-400 text-ink-950 shadow-marker"><Icon size={26} /></span>}
        <h1 className="max-w-3xl text-4xl !text-white sm:text-5xl">{title}</h1>
        {text && <p className="mt-4 max-w-2xl text-lg text-slate-300 sm:text-xl">{text}</p>}
        {children}
      </div>
    </section>
  );
}
