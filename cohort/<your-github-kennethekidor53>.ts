NO 2
ts
Interface CohortMember{
  name:string;
  location:string;
  goals:string[];
  githubUrl?:string;
}
NO 3
Const member:CohortMember ={
  name:"Kenneth Nyola Iningo",
  location:"Lodwar,Turkana County,Kenya",
  goals:[
    "Build full-stack MERN applications",
    "Collaborate on real-world software projects",
    ],
  githubUrl:"https://github.com/kennethekidor53",
};
function introduce(member:CohortMember):string{
  const primaryGoals=member.goals.join(",");
  return 'Hi,I'm ${member.name}based in ${member.location},and my goalsin thiscohort include${primaryGoals}.';
}
console.log(introduce(member));
