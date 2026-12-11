import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getFounderMember } from '@/app/admin/team/actions'
import { FounderProfile } from '@/components/about/FounderProfile'

export async function generateMetadata(): Promise<Metadata> {
    const founder = await getFounderMember()

    if (!founder) {
        return {
            title: 'Profil Founder | SMART in ENGLISH',
            description: 'Profil pendiri lembaga pendidikan SMART in ENGLISH (SMILE).',
        }
    }

    const title = `${founder.name} - ${founder.role} | SMART in ENGLISH`
    const description =
        founder.description?.slice(0, 160).trim() ||
        `Kenali lebih dekat ${founder.name}, ${founder.role} di SMART in ENGLISH (SMILE).`

    return {
        title,
        description,
        openGraph: {
            title,
            description,
            type: 'profile',
            images: founder.image_url ? [{ url: founder.image_url }] : [],
        },
        twitter: {
            card: 'summary_large_image',
            title,
            description,
            images: founder.image_url ? [founder.image_url] : [],
        },
    }
}

export default async function FounderDetailPage() {
    const founder = await getFounderMember()

    if (!founder) {
        notFound()
    }

    return <FounderProfile founder={founder} />
}
