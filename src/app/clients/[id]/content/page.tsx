export default function ContentPage() {
  return (
    <div className="flex flex-col items-center justify-center p-12 animate-in fade-in zoom-in-95 duration-500">
      <div className="w-24 h-24 mb-6 rounded-full bg-surface border border-brand-border flex items-center justify-center text-4xl">
        📅
      </div>
      <h2 className="text-xl font-heading font-bold text-content-primary mb-2">Content Calendar</h2>
      <p className="text-content-muted text-center max-w-md">
        This tab will display a monthly grid view of scheduled and published posts, with status pills and content pillars tracker. Coming in Phase 5.
      </p>
    </div>
  );
}
