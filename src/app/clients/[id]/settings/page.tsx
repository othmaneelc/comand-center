export default function SettingsPage() {
  return (
    <div className="flex flex-col items-center justify-center p-12 animate-in fade-in zoom-in-95 duration-500">
      <div className="w-24 h-24 mb-6 rounded-full bg-surface border border-brand-border flex items-center justify-center text-4xl">
        ⚙️
      </div>
      <h2 className="text-xl font-heading font-bold text-content-primary mb-2">Client Settings</h2>
      <p className="text-content-muted text-center max-w-md">
        Manage contract dates, retainer amounts, integrations, targets, and danger zone actions.
      </p>
    </div>
  );
}
