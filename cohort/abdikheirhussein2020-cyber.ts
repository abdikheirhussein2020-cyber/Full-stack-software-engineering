
interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  githubUrl?: string;
}

const member: CohortMember = {
  name: "Abdikheir Hussein",
  location: "Garissa, Kenya",
  goals: [
    "Learn TypeScript",
    "Become a full-stack developer",
    "Build real-world projects"
  ],
  githubUrl: "https://github.com/abdikheirhussein2020-cyber"
};

function introduce(member: CohortMember): string {
  return `Hi, my name is ${member.name}. I am from ${member.location}, and my goals are to ${member.goals.join(", ")}.`;
}

console.log(introduce(member));
