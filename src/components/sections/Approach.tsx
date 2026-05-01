import type { Professional } from "@/types";

interface ApproachProps {
  professional: Professional;
}

export default function Approach({ professional }: ApproachProps) {
  return (
    <section
      id="enfoque"
      className="py-24 bg-rose-50"
      aria-labelledby="approach-heading"
    >
      <div className="max-w-3xl mx-auto px-6 text-center">
        <p className="text-rose-700 text-sm font-medium tracking-widest uppercase mb-4">
          Enfoque terapéutico
        </p>
        <h2
          id="approach-heading"
          className="font-serif text-3xl md:text-4xl font-semibold text-stone-800 mb-8"
        >
          Cómo trabajo
        </h2>
        <p className="text-stone-600 text-lg leading-relaxed">
          {professional.approach}
        </p>
      </div>
    </section>
  );
}
