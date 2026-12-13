
interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  githubUrl?: string;
}

const member: CohortMember = {
  name: "Duol Daniel Gatbel",
  location: "Kakuma, Kenya",
  goals: [
    "Become a professional full-stack software engineer",
    "Master system design and backend development",
    "Build scalable and secure web applications"
  ],
  githubUrl: "https://github.com/duolgT"
};

function introduce(member: CohortMember): string {
  return `Hello, my name is ${member.name}, I am based in ${member.location}, and my goals are to ${member.goals.join(", ").toLowerCase()}.`;
}

console.log(introduce(member));

export {};
