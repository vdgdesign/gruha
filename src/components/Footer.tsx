export function Footer() {
  return (
    <footer className="section-void border-t-[4px] border-linen/15">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-12 md:flex-row md:items-end md:justify-between md:px-8">
        <div>
          <p className="font-display text-3xl text-linen">Gruha</p>
          <p className="label-mono mt-2 text-linen/40">THE SHARED OS FOR YOUR REMODEL</p>
        </div>
        <div className="label-mono text-[0.625rem] text-linen/30">
          <p>© {new Date().getFullYear()} GRUHA</p>
          <p className="mt-1">BUILT FOR HOMES IN PROGRESS</p>
        </div>
      </div>
    </footer>
  );
}
