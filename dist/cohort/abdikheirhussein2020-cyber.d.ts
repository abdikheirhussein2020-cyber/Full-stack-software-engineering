interface CohortMember {
    name: string;
    location: string;
    goals: string[];
    githubUrl?: string;
}
declare const member: CohortMember;
declare function introduce(member: CohortMember): string;
