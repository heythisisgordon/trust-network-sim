export const Legend = () => (
  <div className="grid grid-cols-3 gap-4 mb-4 text-sm">
    <div className="flex items-center gap-2">
      <div className="w-4 h-4 bg-red-600 rounded-full" />
      <span>Antisocial Individual</span>
    </div>
    <div className="flex items-center gap-2">
      <div className="w-4 h-1 bg-green-500" />
      <span>Healthy Trust (&gt;50%)</span>
    </div>
    <div className="flex items-center gap-2">
      <div className="w-4 h-1 bg-red-500" />
      <span>Broken Trust (&lt;50%)</span>
    </div>
  </div>
);
