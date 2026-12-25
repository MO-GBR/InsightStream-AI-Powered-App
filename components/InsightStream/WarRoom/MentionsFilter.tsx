'use client';

import React from 'react'

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";

const filters = [
    { label: "All", value: "ALL" },
    { label: "Positive", value: "POSITIVE" },
    { label: "Negative", value: "NEGATIVE" },
    { label: "Neutral", value: "NEUTRAL" },
    { label: "Crisis", value: "CRISIS" },
];

const MentionsFilter = ({ activeFilter }: { activeFilter: string }) => {
    const pathname = usePathname();
    const searchParams = useSearchParams();

    const createFilterURL = (filter: string) => {
        const paramsURL = new URLSearchParams(searchParams.toString());
        
        paramsURL.set("filter", filter);
        paramsURL.set("page", "1");

        return `${pathname}?${paramsURL.toString()}`;
    };

    return (
        <div className="flex flex-wrap gap-2">
            {filters.map((filter) => (
                <Link
                    key={filter.value}
                    href={createFilterURL(filter.value)}
                    className={`rounded-lg px-4 py-2 ${
                        activeFilter === filter.value
                            ? "bg-green-500 text-black"
                            : "bg-neutral-800 text-white"
                    }`}
                >
                    {filter.label}
                </Link>
            ))}
        </div>
    )
}

export default MentionsFilter