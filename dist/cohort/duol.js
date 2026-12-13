"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const member = {
    name: "Duol Daniel Gatbel",
    location: "Kakuma, Kenya",
    goals: [
        "Become a professional full-stack software engineer",
        "Master system design and backend development",
        "Build scalable and secure web applications"
    ],
    githubUrl: "https://github.com/duolgT"
};
function introduce(member) {
    return `Hello, my name is ${member.name}, I am based in ${member.location}, and my goals are to ${member.goals.join(", ").toLowerCase()}.`;
}
console.log(introduce(member));
//# sourceMappingURL=duol.js.map