export interface Aspiration {
    label: string;
    title: string;
    description: string;
    labelColor: 'text-cyan-300' | 'text-fuchsia-300' | 'text-purple-300';
    primary?: boolean;
}

export const aspirations: Aspiration[] = [
    {
        label: 'Primary Direction',
        title: 'Web Developer',
        description: 'Specializing in PHP, Laravel, and full-stack web apps that solve everyday recordkeeping and workflow problems.',
        labelColor: 'text-cyan-300',
        primary: true,
    },
    {
        label: 'Hobby & Side Hustle',
        title: 'Music Producer',
        description: 'Amateur remix and mashup creator using Audacity since 2021, inspiring me to develop Needle DAW.',
        labelColor: 'text-fuchsia-300',
    },
    {
        label: 'Hobby & Side Hustle',
        title: 'Novelist',
        description: 'Writing poems, short stories, and novels through independent study, inspiring me to develop Novel Book Maker.',
        labelColor: 'text-purple-300',
    },
];
