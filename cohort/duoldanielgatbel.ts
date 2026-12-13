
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
    "become a full-stack software engineer",
    "master the MERN stack",
    "build scalable and secure applications"
  ],
  githubUrl: "https://github.com/duoldanielgatbel"
};

function introduce(member: CohortMember): string {
  return `My name is ${member.name}, I am based in ${member.location}, and my goals are to ${member.goals.join(", ")}.`;
}

console.log(introduce(member));

export {};
