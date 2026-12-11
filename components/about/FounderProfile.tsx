'use client'

import * as React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import {
    ArrowLeft,
    Award,
    BookOpen,
    Briefcase,
    Check,
    ChevronRight,
    Copy,
    GraduationCap,
    MessageCircle,
    Share2,
    Sparkles,
    User,
} from 'lucide-react'
import { TeamMember } from '@/types/team'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { useWhatsAppModal } from '@/providers/SiteSettingsContext'
import { formatExperienceYears, parseEducationList } from '@/lib/team-utils'

interface FounderProfileProps {
    founder: TeamMember
}

export function FounderProfile({ founder }: FounderProfileProps) {
    const { openWhatsAppModal } = useWhatsAppModal()
    const [copied, setCopied] = React.useState(false)
    const currentUrl = React.useSyncExternalStore(
        () => () => {},
        () => window.location.href,
        () => ''
    )

    const educations = parseEducationList(founder.education)
    const formattedExperience = formatExperienceYears(founder.experience_years, 'long')
    const subjects = Array.isArray(founder.subject_category)
        ? founder.subject_category.filter(Boolean)
        : []

    const handleCopyLink = async () => {
        try {
            await navigator.clipboard.writeText(currentUrl || window.location.href)
            setCopied(true)
            setTimeout(() => setCopied(false), 2500)
        } catch {
            setCopied(true)
            setTimeout(() => setCopied(false), 2500)
        }
    }

    const shareText = encodeURIComponent(
        `Kenali ${founder.name} (${founder.role}) - SMART in ENGLISH`
    )
    const shareUrl = encodeURIComponent(currentUrl)

    return (
        <article className="min-h-screen bg-[#fafafc] pb-24">
            {/* Top Breadcrumb & Back Navigation */}
            <div className="bg-white border-b border-gray-100">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                        <nav
                            aria-label="Breadcrumb"
                            className="flex items-center space-x-2 text-xs sm:text-sm text-gray-500 overflow-x-auto py-1"
                        >
                            <Link href="/" className="hover:text-primary transition-colors shrink-0">
                                Beranda
                            </Link>
                            <ChevronRight className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                            <Link href="/about" className="hover:text-primary transition-colors shrink-0">
                                Tentang Kami
                            </Link>
                            <ChevronRight className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                            <span className="text-gray-900 font-medium truncate">
                                Profil Founder
                            </span>
                        </nav>

                        <Link
                            href="/about#our-team"
                            className="inline-flex items-center text-xs sm:text-sm font-semibold text-primary hover:text-[#1a347d] transition-colors"
                        >
                            <ArrowLeft className="w-4 h-4 mr-1.5" />
                            Kembali ke Tentang Kami
                        </Link>
                    </div>
                </div>
            </div>

            {/* Hero Profile Section */}
            <section className="relative overflow-hidden bg-white border-b border-slate-100 py-12 sm:py-16">
                <div
                    className="absolute inset-0 z-0 opacity-[0.18] pointer-events-none"
                    style={{
                        backgroundImage: 'radial-gradient(#94a3b8 1px, transparent 1px)',
                        backgroundSize: '24px 24px',
                    }}
                />
                <div
                    className="absolute inset-y-0 right-0 w-full lg:w-1/2 opacity-10 pointer-events-none select-none"
                    style={{
                        maskImage: 'linear-gradient(to left, rgba(0,0,0,1) 20%, transparent 90%)',
                        WebkitMaskImage:
                            'linear-gradient(to left, rgba(0,0,0,1) 20%, transparent 90%)',
                    }}
                >
                    <Image
                        src="/bg/visionmission-bg.svg"
                        alt="Decorative Pattern"
                        fill
                        className="object-cover object-right scale-x-[-1]"
                    />
                </div>

                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xl overflow-hidden">
                        <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
                            {/* Photo Column */}
                            <div className="md:col-span-5 relative aspect-[4/5] md:aspect-auto md:min-h-[380px] bg-slate-100">
                                {founder.image_url ? (
                                    <Image
                                        src={founder.image_url}
                                        alt={`Foto ${founder.name}`}
                                        fill
                                        priority
                                        sizes="(max-width: 768px) 100vw, 40vw"
                                        className="object-cover"
                                    />
                                ) : (
                                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 via-slate-50 to-slate-100 text-slate-400 p-6 text-center">
                                        <div className="w-20 h-20 rounded-2xl bg-white border border-slate-200 flex items-center justify-center mb-3 shadow-sm">
                                            <User className="w-10 h-10 text-[#2546a1]" />
                                        </div>
                                        <span className="text-sm font-semibold text-slate-600">
                                            {founder.name}
                                        </span>
                                    </div>
                                )}
                            </div>

                            {/* Identity & Highlights Column */}
                            <div className="md:col-span-7 p-6 sm:p-10 flex flex-col justify-between gap-6">
                                <div>
                                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-50 border border-amber-200/80 text-amber-800 text-xs font-bold uppercase tracking-wider mb-4">
                                        <Award className="w-3.5 h-3.5 text-amber-600" />
                                        Founder SMART in ENGLISH
                                    </div>

                                    <h1 className="text-3xl sm:text-4xl font-bold text-[#0f172a] tracking-tight leading-tight">
                                        {founder.name}
                                    </h1>

                                    <p className="text-base sm:text-lg font-semibold text-[#2546a1] mt-2">
                                        Founder / Director
                                    </p>

                                    {/* Quick Highlight Pills */}
                                    {(formattedExperience || educations.length > 0) && (
                                        <div className="flex flex-wrap gap-2.5 mt-6">
                                            {formattedExperience && (
                                                <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-amber-50/80 border border-amber-200/70 text-sm font-semibold text-amber-900">
                                                    <Briefcase className="w-4 h-4 text-amber-600 shrink-0" />
                                                    <span>Pengalaman {formattedExperience}</span>
                                                </div>
                                            )}

                                            {educations.length > 0 && (
                                                <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-blue-50/80 border border-blue-200/70 text-sm font-semibold text-[#2546a1]">
                                                    <GraduationCap className="w-4 h-4 shrink-0" />
                                                    <span>{educations[0]}</span>
                                                </div>
                                            )}
                                        </div>
                                    )}
                                </div>

                                {/* Share & Quick Actions */}
                                {/* <div className="pt-6 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                                    <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                                        <Share2 className="w-4 h-4 text-[#2546a1]" />
                                        <span>Bagikan Profil</span>
                                    </div>

                                    <div className="flex flex-wrap items-center gap-2">
                                        <a
                                            href={`https://api.whatsapp.com/send?text=${shareText}%20${shareUrl}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-emerald-50 text-emerald-700 hover:bg-emerald-100 transition-colors"
                                        >
                                            <MessageCircle className="w-4 h-4" />
                                            WhatsApp
                                        </a>

                                        <button
                                            type="button"
                                            onClick={handleCopyLink}
                                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors cursor-pointer"
                                        >
                                            {copied ? (
                                                <>
                                                    <Check className="w-4 h-4 text-emerald-600" />
                                                    <span className="text-emerald-600">Tersalin!</span>
                                                </>
                                            ) : (
                                                <>
                                                    <Copy className="w-4 h-4" />
                                                    Salin Link
                                                </>
                                            )}
                                        </button>
                                    </div>
                                </div> */}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Detailed Profile Content */}
            <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Bio / Description */}
                    <div className="lg:col-span-2 bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-xs">
                        <div className="flex items-center gap-2.5 mb-4">
                            <div className="w-9 h-9 rounded-xl bg-blue-50 text-[#2546a1] flex items-center justify-center">
                                <Sparkles className="w-4 h-4" />
                            </div>
                            <h2 className="text-lg font-bold text-slate-900 tracking-tight">
                                Profil & Perjalanan Dedikasi
                            </h2>
                        </div>

                        {founder.description ? (
                            <p className="text-slate-600 text-base leading-relaxed whitespace-pre-line">
                                {founder.description}
                            </p>
                        ) : (
                            <p className="text-slate-400 text-sm italic">
                                Belum ada deskripsi profil lengkap untuk Founder.
                            </p>
                        )}
                    </div>

                    {/* Side Column: Education & Subjects */}
                    <div className="space-y-6">
                        {educations.length > 0 && (
                            <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-xs">
                                <div className="flex items-center justify-between gap-2 mb-4">
                                    <div className="flex items-center gap-2.5">
                                        <div className="w-9 h-9 rounded-xl bg-blue-50 text-[#2546a1] flex items-center justify-center">
                                            <GraduationCap className="w-4 h-4" />
                                        </div>
                                        <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
                                            {educations.length > 1
                                                ? 'Riwayat Pendidikan'
                                                : 'Pendidikan'}
                                        </h2>
                                    </div>
                                    {educations.length > 1 && (
                                        <Badge
                                            variant="outline"
                                            className="bg-blue-50 text-[#2546a1] border-blue-200 font-semibold"
                                        >
                                            {educations.length} Jenjang
                                        </Badge>
                                    )}
                                </div>

                                <div className="space-y-2.5">
                                    {educations.map((edu, idx) => (
                                        <div
                                            key={idx}
                                            className="flex items-start gap-2.5 p-3 rounded-2xl bg-slate-50/90 border border-slate-200/70"
                                        >
                                            <span className="w-5 h-5 rounded-md bg-blue-100 text-[#2546a1] text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                                                {idx + 1}
                                            </span>
                                            <p className="text-sm text-slate-800 leading-snug">
                                                {edu}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {subjects.length > 0 && (
                            <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-xs">
                                <div className="flex items-center gap-2.5 mb-4">
                                    <div className="w-9 h-9 rounded-xl bg-blue-50 text-[#2546a1] flex items-center justify-center">
                                        <BookOpen className="w-4 h-4" />
                                    </div>
                                    <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
                                        Bidang & Program
                                    </h2>
                                </div>

                                <div className="flex flex-wrap gap-2">
                                    {subjects.map((subject, idx) => (
                                        <span
                                            key={idx}
                                            className="inline-block text-xs font-semibold bg-blue-50 text-[#2546a1] px-3 py-1.5 rounded-full border border-blue-100"
                                        >
                                            {subject}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* Bottom CTA Card */}
                <div className="bg-gradient-to-r from-[#2546a1] via-[#1e3a8a] to-[#172554] rounded-3xl p-8 sm:p-10 text-white shadow-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                    <div className="max-w-xl">
                        <h3 className="text-2xl font-bold tracking-tight mb-2">
                            Kenali Program Belajar di SMART in ENGLISH
                        </h3>
                        <p className="text-blue-100 text-sm sm:text-base leading-relaxed">
                            Ingin berkonsultasi langsung mengenai program kursus Bahasa Inggris, Calistung, Matematika, atau Bimbel? Tim kami siap membantu Anda.
                        </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 shrink-0">
                        <Button
                            type="button"
                            onClick={() => openWhatsAppModal()}
                            className="bg-white text-[#2546a1] hover:bg-blue-50 font-bold rounded-full px-6 py-5 cursor-pointer"
                        >
                            <MessageCircle className="w-4 h-4 mr-2" />
                            Konsultasi via WhatsApp
                        </Button>
                        <Link
                            href="/about#our-team"
                            className="inline-flex items-center justify-center px-5 py-2.5 rounded-full border border-white/30 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
                        >
                            Lihat Tim Lainnya
                        </Link>
                    </div>
                </div>
            </section>
        </article>
    )
}
