export function Footer() {
  return (
    <footer className="border-t border-sand py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 md:flex-row">
        <div>
          <p className="font-serif text-xl font-semibold text-charcoal">Gruha</p>
          <p className="mt-1 text-sm text-stone">The shared OS for your remodel.</p>
        </div>
        <p className="text-sm text-stone">
          © {new Date().getFullYear()} Gruha. Built with care for homes in progress.
        </p>
      </div>
    </footer>
  );
}
