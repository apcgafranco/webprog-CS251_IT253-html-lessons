const me = {
  name: "Gian Franco",
  school: "Asia Pacific College",
  course: "Computer Science",
  hobbies: ["Gym", "Playing the guitar", "Boxing", "Muay Thai"]
};

class Student {
  constructor(name, startYear) {
    this.name = name;
    this.startYear = startYear;
  }
  yearsStudying() {
    return new Date().getFullYear() - this.startYear;
  }
}

const myStudent = new Student(me.name, 2024);

document.getElementById("WebCustom").innerHTML =
  "My name is " + me.name + ", I study " + me.course + " at " + me.school + ". " +
  "I've been in college for " + myStudent.yearsStudying() + " year(s).";

function randomHobby() {
  const index = Math.floor(Math.random() * me.hobbies.length);
  document.getElementById("WebCustom").innerHTML +=
    "<br>Recent hobby: " + me.hobbies[index];
}