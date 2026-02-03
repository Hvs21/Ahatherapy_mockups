'use client';

export function CitationLink({ id, className }: { id: number, className?: string }) {
    return (
        <sup className={`text-[10px] font-mono cursor-pointer ${className}`}>
            [{id}]
        </sup>
    );
}
