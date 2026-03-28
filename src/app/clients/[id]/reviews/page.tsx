export default function ReviewsPage() {
  return (
    <div className="flex flex-col items-center justify-center p-12 animate-in fade-in zoom-in-95 duration-500">
      <div className="w-24 h-24 mb-6 rounded-full bg-surface border border-brand-border flex items-center justify-center">
        <span className="text-4xl">⭐</span>
      </div>
      <h2 className="text-xl font-heading font-bold text-content-primary mb-2">Review Management</h2>
      <p className="text-content-muted text-center max-w-md">
        This tab will display live Google Reviews with inline reply functionality once the Google Business Profile API is integrated in Phase 3.
      </p>
    </div>
  );
}
