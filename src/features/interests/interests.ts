export interface Interest {
    title: string;
    subtitle: string;
    description: string;
    iconClass: string;
    imageSrc?: string;
    imageAlt?: string;
}

export const secondaryInterests: Interest[] = [
    {
        title: 'Systems Programming & Low-Level Computing',
        subtitle: 'Technical Exploration',
        description: 'Exploring memory layout, hardware efficiency, and how software operates beneath the surface using Rust, C, and C++.',
        iconClass: 'fa-solid fa-microchip',
        imageSrc: '/images/information-technologist.png',
        imageAlt: 'Information technologist illustration representing systems exploration',
    },
    {
        title: 'Cybersecurity & Application Security',
        subtitle: 'Technical Exploration',
        description: 'Studying secure authentication, input validation, and defensive programming to protect web applications against common vulnerabilities.',
        iconClass: 'fa-solid fa-lock',
        imageSrc: '/images/cybersecurity-expert.png',
        imageAlt: 'Cybersecurity and application security illustration',
    },
    {
        title: 'Music Production & Audio Software',
        subtitle: 'Creative & Technical Interest',
        description: 'Listening to favorite tracks from the mid-2010s, experimenting with amateur remixes and mashups, and learning Audacity since 2019—inspiring my Needle DAW interface exploration.',
        iconClass: 'fa-solid fa-wave-square',
        imageSrc: '/images/disc-jockey.png',
        imageAlt: 'Disc jockey illustration representing music production and audio software',
    },
    {
        title: 'Creative Writing & Novel Development',
        subtitle: 'Literary & Creative Interest',
        description: 'Reading literary works and writing poems, short stories, and novels through independent study—connecting storytelling with structured worldbuilding in Novel Book Maker.',
        iconClass: 'fa-solid fa-feather-pointed',
        imageSrc: '/images/novelist.png',
        imageAlt: 'Novelist illustration representing creative writing and worldbuilding',
    },
];
