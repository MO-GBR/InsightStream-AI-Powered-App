'use client';

import { useProjectStore } from "@/lib/zustand/ProjectStore";
import { useEffect } from "react";

export default function DashboardLayout(
    { children }: { children: React.ReactNode }
) {
    const { fetchProjects } = useProjectStore();

    useEffect(() => {
        fetchProjects();
    }, [fetchProjects]);
    
    return (
        <div>
            {children}
        </div>
    )
};