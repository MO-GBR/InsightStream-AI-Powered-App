import { ProjectType } from '@/types';
import React, { useState } from 'react'
import { useSession } from "next-auth/react"
import { useProjectStore } from '@/lib/zustand/ProjectStore';
import { X } from 'lucide-react';
import Logo from '../Logo';


const ProjectsSearch = () => {
    const [ searchText, setSearchText ] = useState('');

    const { projects } = useProjectStore();

    const searchProjects = (
        projects: ProjectType[],
        searchText: string
    ): ProjectType[] => {

        const query = searchText.trim().toLowerCase();

        if (!query) return projects;

        return projects.filter(project => {
            return [
                project.name,
                project.keyword,
                project.description,
                project.competitorKeyword,
                project.brandVoice
            ].some(value =>
                value?.toLowerCase().includes(query)
            );
        });
    };

    // Usage
    const ProjectsSearchMap = searchProjects(projects, searchText);
    
    return (
        <div>
            <div className='w-[600px] rounded-xl bg-gray-700 shadow-xl p-4 mb-3 flex'>
                <input
                    placeholder="Search InsightStream..."
                    className="border-0 outline-none bg-transparent w-full"
                    value={searchText}
                    onChange={e => setSearchText(e.target.value)}
                />
                {
                    searchText !== '' && <X onClick={() => setSearchText('')} className='cursor-pointer' />
                }
            </div>
            {
                searchText !== '' && (
                    <div className='bg-gray-800 p-2 border rounded-xl text-white w-[49%] absolute max-h-[60vh] overflow-y-scroll search-window'>
                        {
                            ProjectsSearchMap.map((project) => (
                                <div className='border p-3 w-ful m-1 bg-black rounded-[5px]' key={project.id}>
                                    <div className='flex gap-3 mb-3'>
                                        <Logo square="h-5 w-5" dot="h-2 w-2" />
                                        <span>{project.name}</span>
                                    </div>
                                    <div className='flex mb-2'>
                                        <p className='text-[#0fff37] font-bold mr-2'>Project:</p>
                                        <p>{project.keyword}</p>
                                    </div>
                                    <div className='flex mb-2'>
                                        <p className='text-[#0fff37] font-bold mr-2'>Competitor:</p>
                                        <p>{project.competitorKeyword ?? '-'}</p>
                                    </div>
                                    <div className='flex mb-2'>
                                        <p className='text-[#0fff37] font-bold mr-2'>Description:</p>
                                        <p>{project.description}</p>
                                    </div>
                                    <div className='flex mb-2'>
                                        <p className='text-[#0fff37] font-bold mr-2'>Brand Voice:</p>
                                        <p>{project.brandVoice}</p>
                                    </div>
                                </div>
                            ))
                        }
                    </div>
                )
            }
        </div>
    )
}

export default ProjectsSearch