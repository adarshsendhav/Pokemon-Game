export default function Pokeball({ size = 'md', active = true }) {
  const sizeClasses = size === 'sm' ? 'w-3.5 h-3.5' : 'w-6 h-6';
  const dotClasses = size === 'sm' ? 'w-1.5 h-1.5 border' : 'w-2.5 h-2.5 border-2';

  return (
    <span
      aria-hidden="true"
      className={`relative inline-block shrink-0 overflow-hidden rounded-full border-2 border-[#0F172A] transition-all duration-200 ${sizeClasses} ${active
          ? 'opacity-100 motion-safe:hover:scale-110 motion-safe:hover:rotate-12'
          : 'opacity-30'
        }`}
    >
      <span
        className={`block h-1/2 w-full ${active ? 'bg-[#EF4444]' : 'bg-transparent'
          }`}
      />
      <span className="block h-1/2 w-full bg-[#F8FAFC]" />
      <span className="absolute inset-x-0 top-1/2 h-[1.5px] -translate-y-1/2 bg-[#0F172A]" />
      <span
        className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border-[#0F172A] bg-[#F8FAFC] ${dotClasses}`}
      />
    </span>
  );
}
