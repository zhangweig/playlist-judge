interface StyleTagProps {
  tag: string;
  index: number;
}

const TAG_COLORS = [
  "bg-neon-pink/10 text-neon-pink border-neon-pink/30",
  "bg-neon-cyan/10 text-neon-cyan border-neon-cyan/30",
  "bg-neon-purple/10 text-neon-purple border-neon-purple/30",
  "bg-neon-green/10 text-neon-green border-neon-green/30",
  "bg-neon-orange/10 text-neon-orange border-neon-orange/30",
];

export default function StyleTag({ tag, index }: StyleTagProps) {
  const colorClass = TAG_COLORS[index % TAG_COLORS.length];

  return (
    <span
      className={`inline-block px-3 py-1 rounded-full text-xs font-mono 
                  border ${colorClass} transition-all duration-300
                  hover:scale-105 cursor-default`}
      style={{ animationDelay: `${index * 80}ms` }}
    >
      {tag}
    </span>
  );
}
