import { Award, Users } from "lucide-react";
import { getPublicTeamMembers } from "@/app/admin/team/actions";
import { TeamMember } from "@/types/team";
import { TeamGrid } from "./TeamGrid";
import { TeamMemberCard } from "./TeamMemberCard";
import { splitTeamMembers } from "@/lib/team-utils";

interface OurTeamProps {
  members?: TeamMember[];
}

export default async function OurTeam({ members }: OurTeamProps) {
  const teamData = members ?? (await getPublicTeamMembers());
  const { founder, otherMembers } = splitTeamMembers(teamData);

  const hasNoMembers = !founder && otherMembers.length === 0;

  return (
    <section className="py-20 lg:py-28 bg-slate-50/50" id="our-team">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Main Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center justify-center space-x-2 px-4 py-1.5 rounded-full border border-blue-100 bg-blue-50/50 mb-6 shadow-sm">
            <span className="text-[12px] font-bold tracking-[0.15em] text-primary uppercase">
              Keluarga Besar SMILE
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-[#0f172a] leading-tight mb-6 tracking-tight">
            Sosok di Balik
            <br />{" "}
            <span className="italic text-primary font-serif">SMART in ENGLISH</span>
          </h2>
          <p className="text-lg text-gray-500 leading-relaxed max-w-2xl mx-auto">
            Dipandu oleh para pengajar berpengalaman dan didukung tim manajemen yang berdedikasi tinggi untuk kesuksesan belajar Anda.
          </p>
        </div>

        {hasNoMembers && (
          <div className="text-center py-16 bg-white rounded-3xl border border-slate-100 shadow-sm max-w-xl mx-auto">
            <Users className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <p className="text-slate-500 font-medium">
              Informasi tim sedang dalam proses pembaruan.
            </p>
          </div>
        )}

        {/* Section 1: Founder */}
        {founder && (
          <div className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-slate-200/80 pb-6 gap-4">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 text-amber-800 text-xs font-semibold uppercase tracking-wider mb-2 border border-amber-200/70">
                  <Award className="w-3.5 h-3.5 text-amber-600" />
                  Pendiri Lembaga
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight">
                  Founder SMART in ENGLISH
                </h3>
              </div>
              <p className="text-slate-500 text-sm sm:max-w-md text-left sm:text-right">
                Sosok di balik berdirinya SMART in ENGLISH yang berkomitmen menghadirkan pendidikan berkualitas sejak 2007.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              <TeamMemberCard
                member={founder}
                href="/about/founder"
                isFounder
              />
            </div>
          </div>
        )}

        {/* Section 2: Unified Staff & Teacher Grid */}
        {otherMembers.length > 0 && (
          <div className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-slate-200/80 pb-6 gap-4">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-primary text-xs font-semibold uppercase tracking-wider mb-2 border border-blue-100">
                  <Users className="w-3.5 h-3.5" />
                  Tim Pendidik & Manajemen
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight">
                  Tim Staff & Pengajar Kami
                </h3>
              </div>
              <p className="text-slate-500 text-sm sm:max-w-md text-left sm:text-right">
                Kolaborasi tim manajemen yang berdedikasi dan pengajar berpengalaman untuk membimbing perjalanan belajar Anda.
              </p>
            </div>

            <TeamGrid members={otherMembers} showFilterTabs />
          </div>
        )}
      </div>
    </section>
  );
}
