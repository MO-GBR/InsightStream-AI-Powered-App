'use client';

import React from 'react'

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";

interface Props {
    currentPage: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPreviousPage: boolean;
}

const MentionsPagination = ({ currentPage, totalPages, hasNextPage, hasPreviousPage }: Props) => {
    const pathname = usePathname();
    const searchParams = useSearchParams();

    const createPageURL = (page: number) => {
        const paramsURL = new URLSearchParams(searchParams.toString());

        paramsURL.set("page", String(page));

        return `${pathname}?${paramsURL.toString()}`;
    };

    if (totalPages <= 1) return null;

    return (
        <div className="flex items-center justify-center gap-4">
            <Link
                href={createPageURL(currentPage - 1)}
                aria-disabled={currentPage <= 1}
                className={
                    currentPage <= 1
                        ? "pointer-events-none opacity-40"
                        : ""
                }
            >
                Previous
            </Link>

            <span className='bg-black p-2 px-4 text-white font-bold rounded-full'>
                Page {currentPage} of {totalPages}
            </span>

            <Link
                href={createPageURL(currentPage + 1)}
                aria-disabled={currentPage >= totalPages}
                className={
                    currentPage >= totalPages
                        ? "pointer-events-none opacity-40"
                        : ""
                }
            >
                Next
            </Link>
        </div>
    )
}

export default MentionsPagination