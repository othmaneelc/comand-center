export default function TasksPage() {
  return (
    <div className="flex flex-col items-center justify-center p-12 animate-in fade-in zoom-in-95 duration-500">
      <div className="w-24 h-24 mb-6 rounded-full bg-surface border border-brand-border flex items-center justify-center text-4xl">
        ✅
      </div>
      <h2 className="text-xl font-heading font-bold text-content-primary mb-2">Agency Tasks Kanban</h2>
      <p className="text-content-muted text-center max-w-md">
        Manage client-specific tasks in a drag-and-drop Kanban board (To Do, In Progress, Done). Coming in Phase 4.
      </p>
    </div>
  );
}
