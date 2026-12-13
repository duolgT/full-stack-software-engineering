"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const member = {
    name: "Duol Daniel Gatbel",
    location: "Kakuma, Kenya",
    goals: [
        "become a full-stack software engineer",
        "master the MERN stack",
        "build scalable and secure applications"
    ],
    githubUrl: "https://github.com/duoldanielgatbel"
};
function introduce(member) {
    return `My name is ${member.name}, I am based in ${member.location}, and my goals are to ${member.goals.join(", ")}.`;
}
console.log(introduce(member));
//# sourceMappingURL=duoldanielgatbel.js.map