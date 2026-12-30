import { useEffect, useState, type ChangeEvent } from 'react';
import { RotateCcw, Save, Upload, X, Trash2 } from 'lucide-react';
import { INITIAL_MENU_ITEMS } from '../data/restaurantConfig';
import type { ClosingNotice, MenuCategory, OwnerProfile } from '../types';

interface OwnerEditorDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  owner: OwnerProfile;
  closingNotice: ClosingNotice;
  menuPrices: Record<string, number>;
  onSaveOwner: (owner: OwnerProfile) => void;
  onSaveClosingNotice: (notice: ClosingNotice) => void;
  onSaveMenuPrices: (prices: Record<string, number>) => void;
  onResetAll: () => void;
}

type EditorTab = 'notice' | 'owner' | 'prices';

export function OwnerEditorDrawer({
  isOpen,
  onClose,
  owner,
  closingNotice,
  menuPrices,
  onSaveOwner,
  onSaveClosingNotice,
  onSaveMenuPrices,
  onResetAll,
}: OwnerEditorDrawerProps) {
  const [activeTab, setActiveTab] = useState<EditorTab>('prices');
  const [draftOwner, setDraftOwner] = useState<OwnerProfile>(owner);
  const [draftNotice, setDraftNotice] = useState<ClosingNotice>(closingNotice);
  const [draftPrices, setDraftPrices] = useState<Record<string, number>>(menuPrices);
  const [categoryFilter, setCategoryFilter] = useState<'All' | MenuCategory>('All');
  const [savedFeedback, setSavedFeedback] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setDraftOwner(owner);
      setDraftNotice(closingNotice);
      setDraftPrices(menuPrices);
      setSavedFeedback(false);
    }
  }, [isOpen, owner, closingNotice, menuPrices]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handlePhotoUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2.5 * 1024 * 1024) {
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setDraftOwner((prev) => ({ ...prev, photoUrl: reader.result as string }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSave = () => {
    onSaveOwner(draftOwner);
    onSaveClosingNotice(draftNotice);
    onSaveMenuPrices(draftPrices);
    setSavedFeedback(true);
    setTimeout(() => {
      setSavedFeedback(false);
      onClose();
    }, 650);
  };

  const filteredItems = INITIAL_MENU_ITEMS.filter(
    (item) => categoryFilter === 'All' || item.category === categoryFilter
  );

  const uniqueCategories: Array<'All' | MenuCategory> = [
    'All',
    ...Array.from(new Set(INITIAL_MENU_ITEMS.map((i) => i.category))),
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="editor-drawer-title"
    >
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative w-full max-w-xl bg-[#FAF6EE] dark:bg-[#141916] text-[#1E211E] dark:text-[#F4EFE4] h-full flex flex-col border-l border-[#DFD5C2] dark:border-[#2D3731] shadow-2xl">
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#DFD5C2] dark:border-[#2D3731] flex items-center justify-between gap-4">
          <div>
            <h2
              id="editor-drawer-title"
              className="font-display text-xl font-semibold text-[#153D30] dark:text-[#F4EFE4]"
            >
              Edit Restaurant Details
            </h2>
            <p className="text-xs text-[#52574F] dark:text-[#B8B3A5] mt-0.5">
              Changes save locally in this browser for previewing your content.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close editor"
            className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-[#D4C7AE] dark:border-[#36423B] hover:bg-[#F2EBDD] dark:hover:bg-[#1F2722] cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Tab Bar */}
        <div className="px-6 py-3 border-b border-[#DFD5C2] dark:border-[#2D3731] bg-[#F2EBDD]/60 dark:bg-[#191F1B]">
          <div className="flex items-center gap-2">
            {(
              [
                { id: 'prices', label: 'Menu Prices (₹)' },
                { id: 'owner', label: 'Owner Details' },
                { id: 'notice', label: 'Closing Notice' },
              ] as Array<{ id: EditorTab; label: string }>
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-[#153D30] text-[#FAF6EE] dark:bg-[#1E5442] dark:text-[#F4EFE4]'
                    : 'text-[#52574F] dark:text-[#B8B3A5] hover:bg-[#E7DEC9] dark:hover:bg-[#232C27]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
          {activeTab === 'prices' && (
            <div className="space-y-4">
              <div>
                <label
                  htmlFor="editor-menu-cat"
                  className="block text-xs font-semibold text-[#52574F] dark:text-[#B8B3A5] mb-1.5"
                >
                  Filter by category
                </label>
                <select
                  id="editor-menu-cat"
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value as 'All' | MenuCategory)}
                  className="w-full h-10 px-3 rounded-lg border border-[#D4C7AE] dark:border-[#36423B] bg-[#FFFFFF] dark:bg-[#191F1B] text-sm"
                >
                  {uniqueCategories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div className="divide-y divide-[#DFD5C2] dark:divide-[#2D3731] border border-[#DFD5C2] dark:border-[#2D3731] rounded-xl bg-[#FFFFFF] dark:bg-[#191F1B]">
                {filteredItems.map((item) => (
                  <div
                    key={item.id}
                    className="px-4 py-3 flex items-center justify-between gap-4"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-medium truncate">{item.name}</p>
                      <p className="text-xs text-[#52574F] dark:text-[#B8B3A5]">
                        {item.category}
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <span className="text-sm text-[#52574F] dark:text-[#B8B3A5]">₹</span>
                      <input
                        type="number"
                        min={0}
                        step={5}
                        aria-label={`Price for ${item.name}`}
                        value={draftPrices[item.id] ?? item.price}
                        onChange={(e) => {
                          const val = Math.max(0, Number(e.target.value) || 0);
                          setDraftPrices((prev) => ({ ...prev, [item.id]: val }));
                        }}
                        className="w-24 h-9 px-2.5 rounded-lg border border-[#D4C7AE] dark:border-[#36423B] bg-[#FAF6EE] dark:bg-[#141916] text-sm font-semibold tabular-nums text-right"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'owner' && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#52574F] dark:text-[#B8B3A5] mb-1.5">
                  Owner Photo
                </label>
                <div className="flex items-center gap-4">
                  <div className="w-20 h-20 rounded-xl border border-[#DFD5C2] dark:border-[#2D3731] overflow-hidden bg-[#F2EBDD] dark:bg-[#191F1B] flex items-center justify-center shrink-0">
                    {draftOwner.photoUrl ? (
                      <img
                        src={draftOwner.photoUrl}
                        alt="Owner preview"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span className="text-[11px] text-center text-[#52574F] dark:text-[#B8B3A5] px-1">
                        Placeholder
                      </span>
                    )}
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <label className="inline-flex items-center gap-2 h-10 px-4 rounded-lg border border-[#D4C7AE] dark:border-[#36423B] bg-[#FFFFFF] dark:bg-[#191F1B] text-xs font-semibold cursor-pointer hover:border-[#153D30] dark:hover:border-[#DFB45E]">
                      <Upload className="w-4 h-4" aria-hidden="true" />
                      <span>Upload Photo</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handlePhotoUpload}
                        className="sr-only"
                      />
                    </label>
                    {draftOwner.photoUrl && (
                      <button
                        type="button"
                        onClick={() => setDraftOwner((prev) => ({ ...prev, photoUrl: null }))}
                        className="inline-flex items-center gap-1.5 h-10 px-3 rounded-lg text-xs font-medium text-[#8A3B24] dark:text-[#F29C79] hover:bg-[#F2EBDD] dark:hover:bg-[#1F2722] cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Remove</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>

              <div>
                <label
                  htmlFor="owner-name"
                  className="block text-xs font-semibold text-[#52574F] dark:text-[#B8B3A5] mb-1"
                >
                  Owner Name
                </label>
                <input
                  id="owner-name"
                  type="text"
                  value={draftOwner.name}
                  onChange={(e) => setDraftOwner((prev) => ({ ...prev, name: e.target.value }))}
                  className="w-full h-10 px-3 rounded-lg border border-[#D4C7AE] dark:border-[#36423B] bg-[#FFFFFF] dark:bg-[#191F1B] text-sm"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="owner-role"
                    className="block text-xs font-semibold text-[#52574F] dark:text-[#B8B3A5] mb-1"
                  >
                    Role / Title
                  </label>
                  <input
                    id="owner-role"
                    type="text"
                    value={draftOwner.role}
                    onChange={(e) => setDraftOwner((prev) => ({ ...prev, role: e.target.value }))}
                    className="w-full h-10 px-3 rounded-lg border border-[#D4C7AE] dark:border-[#36423B] bg-[#FFFFFF] dark:bg-[#191F1B] text-sm"
                  />
                </div>
                <div>
                  <label
                    htmlFor="owner-since"
                    className="block text-xs font-semibold text-[#52574F] dark:text-[#B8B3A5] mb-1"
                  >
                    Serving Since Label
                  </label>
                  <input
                    id="owner-since"
                    type="text"
                    value={draftOwner.sinceLabel}
                    onChange={(e) =>
                      setDraftOwner((prev) => ({ ...prev, sinceLabel: e.target.value }))
                    }
                    className="w-full h-10 px-3 rounded-lg border border-[#D4C7AE] dark:border-[#36423B] bg-[#FFFFFF] dark:bg-[#191F1B] text-sm"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="owner-quote"
                  className="block text-xs font-semibold text-[#52574F] dark:text-[#B8B3A5] mb-1"
                >
                  Welcome Quote
                </label>
                <textarea
                  id="owner-quote"
                  rows={3}
                  value={draftOwner.quote}
                  onChange={(e) => setDraftOwner((prev) => ({ ...prev, quote: e.target.value }))}
                  className="w-full p-3 rounded-lg border border-[#D4C7AE] dark:border-[#36423B] bg-[#FFFFFF] dark:bg-[#191F1B] text-sm"
                />
              </div>

              <div>
                <label
                  htmlFor="owner-story-1"
                  className="block text-xs font-semibold text-[#52574F] dark:text-[#B8B3A5] mb-1"
                >
                  Story Paragraph 1
                </label>
                <textarea
                  id="owner-story-1"
                  rows={3}
                  value={draftOwner.story[0] ?? ''}
                  onChange={(e) =>
                    setDraftOwner((prev) => ({
                      ...prev,
                      story: [e.target.value, prev.story[1] ?? ''],
                    }))
                  }
                  className="w-full p-3 rounded-lg border border-[#D4C7AE] dark:border-[#36423B] bg-[#FFFFFF] dark:bg-[#191F1B] text-sm"
                />
              </div>

              <div>
                <label
                  htmlFor="owner-story-2"
                  className="block text-xs font-semibold text-[#52574F] dark:text-[#B8B3A5] mb-1"
                >
                  Story Paragraph 2
                </label>
                <textarea
                  id="owner-story-2"
                  rows={3}
                  value={draftOwner.story[1] ?? ''}
                  onChange={(e) =>
                    setDraftOwner((prev) => ({
                      ...prev,
                      story: [prev.story[0] ?? '', e.target.value],
                    }))
                  }
                  className="w-full p-3 rounded-lg border border-[#D4C7AE] dark:border-[#36423B] bg-[#FFFFFF] dark:bg-[#191F1B] text-sm"
                />
              </div>
            </div>
          )}

          {activeTab === 'notice' && (
            <div className="space-y-4">
              <label className="flex items-center gap-3 p-4 rounded-xl border border-[#DFD5C2] dark:border-[#2D3731] bg-[#FFFFFF] dark:bg-[#191F1B] cursor-pointer">
                <input
                  type="checkbox"
                  checked={draftNotice.enabled}
                  onChange={(e) =>
                    setDraftNotice((prev) => ({ ...prev, enabled: e.target.checked }))
                  }
                  className="w-4 h-4 accent-[#153D30]"
                />
                <span className="text-sm font-medium">
                  Display closing / holiday notice on website
                </span>
              </label>

              <div>
                <label
                  htmlFor="notice-title"
                  className="block text-xs font-semibold text-[#52574F] dark:text-[#B8B3A5] mb-1"
                >
                  Notice Heading
                </label>
                <input
                  id="notice-title"
                  type="text"
                  value={draftNotice.title}
                  onChange={(e) => setDraftNotice((prev) => ({ ...prev, title: e.target.value }))}
                  className="w-full h-10 px-3 rounded-lg border border-[#D4C7AE] dark:border-[#36423B] bg-[#FFFFFF] dark:bg-[#191F1B] text-sm"
                />
              </div>

              <div>
                <label
                  htmlFor="notice-message"
                  className="block text-xs font-semibold text-[#52574F] dark:text-[#B8B3A5] mb-1"
                >
                  Notice Message
                </label>
                <textarea
                  id="notice-message"
                  rows={4}
                  value={draftNotice.message}
                  onChange={(e) =>
                    setDraftNotice((prev) => ({ ...prev, message: e.target.value }))
                  }
                  className="w-full p-3 rounded-lg border border-[#D4C7AE] dark:border-[#36423B] bg-[#FFFFFF] dark:bg-[#191F1B] text-sm"
                />
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="px-6 py-4 border-t border-[#DFD5C2] dark:border-[#2D3731] bg-[#F2EBDD]/60 dark:bg-[#191F1B] flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              onResetAll();
              onClose();
            }}
            className="inline-flex items-center gap-1.5 h-10 px-3 rounded-lg text-xs font-medium text-[#52574F] dark:text-[#B8B3A5] hover:text-[#8A3B24] dark:hover:text-[#F29C79] cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Reset Defaults</span>
          </button>

          <button
            type="button"
            onClick={handleSave}
            className="inline-flex items-center gap-2 h-10 px-5 rounded-lg bg-[#153D30] hover:bg-[#0E2C22] dark:bg-[#1E5442] dark:hover:bg-[#266A54] text-[#FAF6EE] text-sm font-semibold cursor-pointer transition-colors"
          >
            <Save className="w-4 h-4" aria-hidden="true" />
            <span>{savedFeedback ? 'Saved!' : 'Save Changes'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
