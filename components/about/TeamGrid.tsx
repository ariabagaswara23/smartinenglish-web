'use client'

import * as React from 'react'
import { GraduationCap, User, Users } from 'lucide-react'
import { TeamMember } from '@/types/team'
import { TeamDetailModal } from './TeamDetailModal'
import { TeamMemberCard } from './TeamMemberCard'

type TeamFilter = 'all' | 'teacher' | 'staff'

interface TeamGridProps {
    members: TeamMember[]
    showFilterTabs?: boolean
}

export function TeamGrid({ members, showFilterTabs = false }: TeamGridProps) {
    const [selectedMember, setSelectedMember] = React.useState<TeamMember | null>(null)
    const [activeFilter, setActiveFilter] = React.useState<TeamFilter>('all')

    const teacherCount = React.useMemo(
        () => members.filter((member) => member.type === 'teacher').length,
        [members]
    )
    const staffCount = React.useMemo(
        () => members.filter((member) => member.type === 'staff').length,
        [members]
    )

    const shouldShowTabs = showFilterTabs && teacherCount > 0 && staffCount > 0

    const filteredMembers = React.useMemo(() => {
        if (!shouldShowTabs || activeFilter === 'all') return members
        return members.filter((member) => member.type === activeFilter)
    }, [members, activeFilter, shouldShowTabs])

    const filterTabs: { key: TeamFilter; label: string; count: number; icon: React.ReactNode }[] = [
        {
            key: 'all',
            label: 'Semua Tim',
            count: members.length,
            icon: <Users className="w-3.5 h-3.5" />,
        },
        {
            key: 'teacher',
            label: 'Pengajar',
            count: teacherCount,
            icon: <GraduationCap className="w-3.5 h-3.5" />,
        },
        {
            key: 'staff',
            label: 'Staff & Manajemen',
            count: staffCount,
            icon: <User className="w-3.5 h-3.5" />,
        },
    ]

    return (
        <>
            {shouldShowTabs && (
                <div className="flex justify-center sm:justify-start">
                    <div
                        role="tablist"
                        aria-label="Filter anggota tim"
                        className="inline-flex flex-wrap items-center gap-1.5 bg-slate-100/90 p-1.5 rounded-2xl border border-slate-200/70"
                    >
                        {filterTabs.map((tab) => {
                            const isActive = activeFilter === tab.key
                            return (
                                <button
                                    key={tab.key}
                                    type="button"
                                    role="tab"
                                    aria-selected={isActive}
                                    onClick={() => setActiveFilter(tab.key)}
                                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                                        isActive
                                            ? 'bg-white text-slate-900 shadow-sm'
                                            : 'text-slate-500 hover:text-slate-800'
                                    }`}
                                >
                                    <span className={isActive ? 'text-[#2546a1]' : 'text-slate-400'}>
                                        {tab.icon}
                                    </span>
                                    <span>{tab.label}</span>
                                    <span
                                        className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                                            isActive
                                                ? 'bg-blue-50 text-[#2546a1]'
                                                : 'bg-slate-200/70 text-slate-600'
                                        }`}
                                    >
                                        {tab.count}
                                    </span>
                                </button>
                            )
                        })}
                    </div>
                </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                {filteredMembers.map((member) => (
                    <TeamMemberCard
                        key={member.id}
                        member={member}
                        onSelect={setSelectedMember}
                    />
                ))}
            </div>

            <TeamDetailModal
                member={selectedMember}
                isOpen={!!selectedMember}
                onClose={() => setSelectedMember(null)}
            />
        </>
    )
}
