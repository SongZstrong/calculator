"use client";

export interface HistoryItem {
  id: string;
  text: string;
  createdAt: number;
}

interface HistoryTapeDrawerProps {
  items: HistoryItem[];
  open: boolean;
  copiedId: string | null;
  labels: {
    handle: string;
    title: string;
    clearAll: string;
    empty: string;
    copy: string;
    copied: string;
  };
  onToggle: () => void;
  onClear: () => void;
  onCopy: (item: HistoryItem) => void;
}

export default function HistoryTapeDrawer({
  items,
  open,
  copiedId,
  labels,
  onToggle,
  onClear,
  onCopy,
}: HistoryTapeDrawerProps) {
  return (
    <aside className={`history-drawer ${open ? "active" : ""}`}>
      <button className="history-handle" onClick={onToggle} aria-expanded={open}>
        {labels.handle} ({items.length})
      </button>
      <div className="history-body">
        <div className="history-header">
          <h3>{labels.title}</h3>
          <button className="history-clear-btn" onClick={onClear}>
            {labels.clearAll}
          </button>
        </div>

        <div className="history-list">
          {items.length === 0 ? (
            <p className="history-empty">{labels.empty}</p>
          ) : (
            items.map((item) => (
              <div className="history-item" key={item.id}>
                <p className="history-text">{item.text}</p>
                <button className="history-copy-btn" onClick={() => onCopy(item)}>
                  {copiedId === item.id ? labels.copied : labels.copy}
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </aside>
  );
}
