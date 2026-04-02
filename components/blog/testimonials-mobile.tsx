"use client";

import { useRef, useState } from "react";

interface Testimonial {
  content: string;
  id: number;
}

export default function TestimonialsMobile({
  testimonials,
}: {
  testimonials: Testimonial[];
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="flex flex-col justify-center space-y-4 pt-8 sm:hidden">
      <div className="space-y-6" ref={ref}>
        {testimonials.slice(0, expanded ? undefined : 4).map((testimonial) => (
          <div className="rounded-lg border p-4" key={testimonial.id}>
            <p>{testimonial.content}</p>
          </div>
        ))}
      </div>
      {!expanded && (
        <button
          className="mx-5 rounded-full border border-gray-300 bg-white px-4 py-1.5 font-medium text-sm shadow-sm"
          onClick={() => setExpanded(true)}
          type="button"
        >
          Vis mer
        </button>
      )}
      {expanded && (
        <button
          className="sticky inset-x-0 bottom-4 mx-5 rounded-full border border-gray-300 bg-white px-4 py-1.5 font-medium text-sm shadow-sm"
          onClick={() => setExpanded(false)}
          type="button"
        >
          Vis mindre
        </button>
      )}
    </div>
  );
}
