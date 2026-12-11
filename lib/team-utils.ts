import type { TeamMember } from '@/types/team'

/**
 * Checks whether a team member has a Founder role (case-insensitive).
 */
export function isFounderMember(member: Pick<TeamMember, 'role'>): boolean {
    return (member.role ?? '').toLowerCase().includes('founder')
}

/**
 * Normalizes the education field into a clean array of non-empty strings.
 */
export function parseEducationList(education?: string[] | string | null): string[] {
    if (Array.isArray(education)) {
        return education.map((item) => item.trim()).filter(Boolean)
    }
    if (typeof education === 'string' && education.trim()) {
        return [education.trim()]
    }
    return []
}

/**
 * Formats experience years consistently, avoiding duplicate "Tahun"/"Thn" suffixes.
 */
export function formatExperienceYears(
    experienceYears?: string | null,
    unit: 'short' | 'long' = 'long'
): string | null {
    const trimmed = experienceYears?.trim()
    if (!trimmed) return null

    const lower = trimmed.toLowerCase()
    if (lower.includes('tahun') || lower.includes('thn')) {
        return trimmed
    }

    return unit === 'short' ? `${trimmed} Thn` : `${trimmed} Tahun`
}

/**
 * Splits public team members into the primary Founder profile and the remaining
 * staff/teacher members ordered by type (staff first, then teacher) and order_index.
 */
export function splitTeamMembers(members: TeamMember[]): {
    founder: TeamMember | null
    otherMembers: TeamMember[]
} {
    const sortedByOrder = [...members].sort(
        (a, b) => (a.order_index ?? 0) - (b.order_index ?? 0)
    )

    const founder = sortedByOrder.find((member) => isFounderMember(member)) ?? null

    const remaining = sortedByOrder.filter((member) => !isFounderMember(member))
    const staff = remaining.filter((member) => member.type === 'staff')
    const teachers = remaining.filter((member) => member.type === 'teacher')

    return {
        founder,
        otherMembers: [...staff, ...teachers],
    }
}
