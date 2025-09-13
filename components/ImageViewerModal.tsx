import React from 'react';

interface ImageViewerModalProps {
  isOpen: boolean;
  onClose: () => void;
  images: { lock: string; hint: string } | null;
}

export const ImageViewerModal: React.FC<ImageViewerModalProps> = ({ isOpen, onClose, images }) => {
  if (!isOpen || !images) return null;

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-80 flex justify-center items-center z-50 p-4 transition-opacity"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="image-viewer-title"
    >
      <div
        className="bg-slate-100 dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] border border-slate-300 dark:border-slate-700 flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 bg-slate-100/80 dark:bg-slate-800/80 backdrop-blur-sm p-5 border-b border-slate-300 dark:border-slate-700 flex justify-between items-center z-10 flex-shrink-0">
          <h2 id="image-viewer-title" className="text-2xl font-bold text-slate-900 dark:text-white">🖼️ Request Images</h2>
          <button
            onClick={onClose}
            className="text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors text-3xl"
            aria-label="Close image viewer"
          >
            &times;
          </button>
        </div>
        <div className="p-6 flex-grow overflow-y-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <h3 className="text-lg font-semibold text-cyan-600 dark:text-cyan-400">Lock Screen</h3>
              <div className="bg-slate-200 dark:bg-slate-900 rounded-lg overflow-hidden border border-slate-300 dark:border-slate-700">
                <img src={images.lock} alt="Lock Screen" className="w-full h-auto object-contain" />
              </div>
            </div>
            <div className="space-y-3">
              <h3 className="text-lg font-semibold text-cyan-600 dark:text-cyan-400">Hint ID</h3>
               <div className="bg-slate-200 dark:bg-slate-900 rounded-lg overflow-hidden border border-slate-300 dark:border-slate-700">
                <img src={images.hint} alt="Hint ID" className="w-full h-auto object-contain" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};