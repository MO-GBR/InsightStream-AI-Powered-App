"use client"

import { InsightStreamLinks } from "@/constants"
import { useToggleMenuStore } from "@/lib/zustand/ToggleStore"
import { Command } from "cmdk"
import { useRouter } from "next/navigation"
import { useState, useEffect } from "react"
import { CirclePlus, Loader, Shapes, TriangleAlert, Volume2Icon } from 'lucide-react';
import ProjectsSearch from "./ProjectsSearch"

import AddProjectModal from './Dashboard/AddProjectModal';
import { useModalStore } from '@/lib/zustand/ModalStore';
import { apiFetcher } from "@/lib/utils/API_Fetcher"

const CommandBar = () => {
    const [ collectMentions, setCollectMentions ] = useState(false);
    const [ scanRisk, setScanRisk ] = useState(false);
    const [ generateBriefing, setGenerateBriefing ] = useState(false);

    const router = useRouter();

    const { open: openCommandMenu, toggle: toggleCommandMenu, setToggle: setToggleCommandMenu } = useToggleMenuStore();

    const { openModal } = useModalStore();

    const collectMentionsCommand = async () => {
        try {
            setCollectMentions(true);
            await apiFetcher('/api/cron/ingestion', { method: "POST" });
        } catch (error) {
            console.log('Error collecting mentions:', error);
        } finally {
            setCollectMentions(false);
        }
    };

    const scanRiskCommand = async () => {
        try {
            setScanRisk(true);
            await apiFetcher('/api/cron/crisis', { method: "POST" });
        } catch (error) {
            console.log('Error scanning risk:', error);
        } finally {
            setScanRisk(false);
        }
    };

    const generateBriefingCommand = async () => {
        try {
            setGenerateBriefing(true);
            await apiFetcher('/api/cron/briefing', { method: "POST" });
        } catch (error) {
            console.log('Error scanning risk:', error);
        } finally {
            setGenerateBriefing(false);
        }
    };

    const createProjectCommand = () => {
        try {
            setToggleCommandMenu(false);
            openModal(<AddProjectModal />);
            console.log('Modal opened successfully');
        } catch (error) {
            console.error('Error opening modal:', error);
        }
    };

    useEffect(() => {
        const down = (e: KeyboardEvent) => {
            if((e.ctrlKey || e.metaKey) && e.key === "k") {
                e.preventDefault();
                toggleCommandMenu();
            }
        };

        document.addEventListener('keydown', down);

        return () => document.removeEventListener('keydown', down);
    }, []);
    
    return (
        <Command.Dialog
            open={openCommandMenu} 
            className="fixed inset-0 z-50 flex-center bg-black/40"
            onOpenChange={setToggleCommandMenu} label="Command Menu"
        >
            <Command className="w-fit rounded-xl flex-center flex-col border bg-black shadow-xl p-4">
                <ProjectsSearch />
                <div className="flex-center gap-2 my-2 w-full">
                    <div className="w-32 bg-gray-700 h-[1px] rounded-xl" />
                    <span className="font-bold text-gray-400">Commands</span>
                    <div className="w-32 bg-gray-700 h-[1px] rounded-xl" />
                </div>
                <div className="flex-center gap-2">
                    <button
                        className="rounded-[5px] text-sm p-1 px-5 bg-green-700 text-white font-bold flex-center gap-2"
                        onClick={() => createProjectCommand()}
                    >
                        <CirclePlus size={20} /> Add Project
                    </button>
                    <button
                        className="rounded-[5px] text-sm p-1 px-5 bg-yellow-700 text-white font-bold flex-center gap-2"
                        onClick={collectMentionsCommand}
                    >
                        {collectMentions ? <Loader size={20} /> : <Shapes size={20} />} Collect Mentions
                    </button>
                    <button
                        className="rounded-[5px] text-sm p-1 px-4 bg-red-700 text-white font-bold flex-center gap-2"
                        onClick={scanRiskCommand}
                    >
                        {scanRisk ? <Loader size={20} /> : <TriangleAlert size={20} />} Scan Risk
                    </button>
                    <button
                        className="rounded-[5px] text-sm p-1 px-5 bg-blue-700 text-white font-bold flex-center gap-2"
                        onClick={generateBriefingCommand}
                    >
                        {generateBriefing ? <Loader size={20} /> : <Volume2Icon size={20} />} Generate Briefing
                    </button>
                </div>
                <div className="flex-center gap-2 my-2 w-full">
                    <div className="w-32 bg-gray-700 h-[1px] rounded-xl" />
                    <span className="font-bold text-gray-400">Navigation</span>
                    <div className="w-32 bg-gray-700 h-[1px] rounded-xl" />
                </div>
                <Command.List className="flex flex-col w-full">
                    {
                        InsightStreamLinks.map((link, index) => (
                            <Command.Item key={index} onSelect={() => router.push(link.href)} className="cursor-pointer hover:text-gray-400">
                                {link.name}
                            </Command.Item>
                        ))
                    }
                </Command.List>
            </Command>
        </Command.Dialog>
    )
}

export const CommandSign = () => {
    const { toggle: toggleCommandMenu } = useToggleMenuStore();

    return (
        <div className="border rounded-xl p-3 border-green-600 text-sm text-muted-foreground hidden md:block" onClick={() => toggleCommandMenu()}>
            ⌘K Click <span className="p-1 bg-green-800 text-white rounded-[10px] m-1">Ctrl K</span> to display command palette
        </div>
    )
};

export default CommandBar