import { cn } from "@/lib/utils";

export default function NoteContent({ content }: { content: string }) {
  const blocks = content.split("\n").reduce<Array<{ type: "h1" | "h2" | "p"; text: string }>>(
    (acc, line) => {
      const trimmed = line.trim();
      if (!trimmed) return acc;
      if (trimmed.startsWith("## ")) {
        acc.push({ type: "h2", text: trimmed.slice(3) });
      } else if (trimmed.startsWith("# ")) {
        acc.push({ type: "h1", text: trimmed.slice(2) });
      } else if (acc.length > 0 && acc[acc.length - 1].type === "p") {
        acc[acc.length - 1].text += ` ${trimmed}`;
      } else {
        acc.push({ type: "p", text: trimmed });
      }
      return acc;
    },
    [],
  );

  return (
    <div className="note-content">
      {blocks.map((block, index) => {
        const className = block.type === "h1" ? "mt-0" : "";
        if (block.type === "p") return <p key={index}>{block.text}</p>;
        if (block.type === "h2") return <h2 key={index}>{block.text}</h2>;
        return <h1 key={index} className={cn(className)}>{block.text}</h1>;
      })}
    </div>
  );
}
