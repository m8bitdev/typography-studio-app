'use client';

import { useState, useRef } from 'react';
import { toPng } from 'html-to-image';

// Background presets (Fixed color previews)
const BACKGROUNDS = [
  { id: 'dark', name: 'Jet Black', class: 'bg-zinc-950 text-zinc-50', preview: 'bg-zinc-950' },
  { id: 'light', name: 'Pure White', class: 'bg-white text-zinc-900 border border-zinc-100', preview: 'bg-white border border-zinc-200' },
  { id: 'sunset', name: 'Sunset Glow', class: 'bg-gradient-to-tr from-amber-500 to-rose-500 text-white', preview: 'bg-gradient-to-tr from-amber-500 to-rose-500' },
  { id: 'ocean', name: 'Deep Ocean', class: 'bg-gradient-to-tr from-blue-600 to-indigo-900 text-white', preview: 'bg-gradient-to-tr from-blue-600 to-indigo-900' },
  { id: 'cyber', name: 'Cyber Neon', class: 'bg-gradient-to-tr from-purple-800 to-cyan-500 text-white', preview: 'bg-gradient-to-tr from-purple-800 to-cyan-500' },
];

// Aspect ratio presets
const RATIOS = [
  { id: 'square', name: '1:1 Square', class: 'w-[380px] h-[380px]' },
  { id: 'story', name: '9:16 Story', class: 'w-[250px] h-[444px]' },
  { id: 'banner', name: '16:9 Banner', class: 'w-[444px] h-[250px]' },
];

export default function ModernImageGenerator() {
  const [text, setText] = useState('Less is more.');
  const [selectedBg, setSelectedBg] = useState(BACKGROUNDS[0]);
  const [selectedRatio, setSelectedRatio] = useState(RATIOS[0]);
  const [fontSize, setFontSize] = useState(32);
  const [isDownloading, setIsDownloading] = useState(false);
  
  const imageRef = useRef<HTMLDivElement>(null);

  const downloadImage = async () => {
    if (imageRef.current === null) return;
    setIsDownloading(true);

    try {
      const dataUrl = await toPng(imageRef.current, { cacheBust: true, pixelRatio: 3 });
      
      const link = document.createElement('a');
      link.download = `minimal-typography-${Date.now()}.png`;
      link.href = dataUrl;
      link.click();
    } catch (error) {
      console.error('Failed to generate image', error);
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <main className="min-h-screen bg-zinc-50 text-zinc-900 antialiased font-sans flex items-center justify-center p-6 md:p-12">
      <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left: Preview Area */}
        <div className="lg:col-span-7 flex flex-col items-center justify-center bg-zinc-100 rounded-2xl p-8 border border-zinc-200/60 shadow-sm min-h-[550px]">
          <span className="text-xs font-mono text-zinc-400 mb-6 uppercase tracking-widest">Preview</span>
          
          {/* Export Target */}
          <div className="shadow-2xl rounded-xl overflow-hidden transition-all duration-300">
            <div
              ref={imageRef}
              className={`${selectedBg.class} ${selectedRatio.class} flex items-center justify-center p-8 text-center transition-all duration-300`}
            >
              <p 
                style={{ fontSize: `${fontSize}px` }} 
                className="font-bold tracking-tight leading-snug break-all select-none whitespace-pre-wrap font-sans"
              >
                {text || ' '}
              </p>
            </div>
          </div>
        </div>

        {/* Right: Control Panel */}
        <div className="lg:col-span-5 space-y-6 bg-white p-6 rounded-2xl border border-zinc-200/60 shadow-sm">
          <div>
            <h1 className="text-lg font-bold tracking-tight text-zinc-900">Typography Studio</h1>
            <p className="text-xs text-zinc-500 mt-1">Generate beautiful minimalist text images instantly.</p>
          </div>

          <hr className="border-zinc-100" />

          {/* Option 1: Text Input */}
          <div className="space-y-2">
            <label className="text-xs font-medium uppercase tracking-wider text-zinc-400 font-mono">Text</label>
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              rows={2}
              className="w-full px-4 py-3 bg-zinc-50 border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-zinc-900 focus:bg-white text-sm transition-all text-zinc-900 resize-none"
              placeholder="Type your message here..."
            />
          </div>

          {/* Option 2: Font Size */}
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <label className="text-xs font-medium uppercase tracking-wider text-zinc-400 font-mono">Font Size</label>
              <span className="text-xs font-mono text-zinc-600 bg-zinc-100 px-2 py-0.5 rounded">{fontSize}px</span>
            </div>
            <input
              type="range"
              min="16"
              max="72"
              value={fontSize}
              onChange={(e) => setFontSize(Number(e.target.value))}
              className="w-full h-1 bg-zinc-200 rounded-lg appearance-none cursor-pointer accent-zinc-900"
            />
          </div>

          {/* Option 3: Aspect Ratio */}
          <div className="space-y-2">
            <label className="text-xs font-medium uppercase tracking-wider text-zinc-400 font-mono">Aspect Ratio</label>
            <div className="grid grid-cols-3 gap-2">
              {RATIOS.map((ratio) => (
                <button
                  key={ratio.id}
                  onClick={() => setSelectedRatio(ratio)}
                  className={`py-2 px-3 text-xs font-medium rounded-lg border transition-all ${
                    selectedRatio.id === ratio.id
                      ? 'border-zinc-900 bg-zinc-900 text-white shadow-sm'
                      : 'border-zinc-200 bg-white text-zinc-600 hover:bg-zinc-50'
                  }`}
                >
                  {ratio.name.split(' ')[0]}
                </button>
              ))}
            </div>
          </div>

          {/* Option 4: Style & Color */}
          <div className="space-y-2">
            <label className="text-xs font-medium uppercase tracking-wider text-zinc-400 font-mono">Style & Color</label>
            <div className="flex flex-wrap gap-2">
              {BACKGROUNDS.map((bg) => (
                <button
                  key={bg.id}
                  onClick={() => setSelectedBg(bg)}
                  className={`px-3 py-2 text-xs font-medium rounded-xl border flex items-center gap-2 transition-all ${
                    selectedBg.id === bg.id
                      ? 'border-zinc-900 ring-2 ring-zinc-900/10 font-semibold text-zinc-900'
                      : 'border-zinc-200 text-zinc-600 hover:border-zinc-400'
                  }`}
                >
                  {/* Fixed: Clean, independent gradient class for the preview dot */}
                  <span className={`w-3 h-3 rounded-full shrink-0 ${bg.preview}`} />
                  {bg.name}
                </button>
              ))}
            </div>
          </div>

          {/* Download Action Button */}
          <button
            onClick={downloadImage}
            disabled={isDownloading}
            className="w-full mt-4 py-3.5 bg-zinc-900 hover:bg-zinc-800 disabled:bg-zinc-400 text-white font-medium text-sm rounded-xl transition-all duration-200 shadow-md hover:shadow-lg flex items-center justify-center gap-2"
          >
            {isDownloading ? (
              <span className="animate-pulse">Generating...</span>
            ) : (
              <>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                Export High-Res PNG
              </>
            )}
          </button>
        </div>

      </div>
    </main>
  );
}