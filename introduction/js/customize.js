const me = {
  name: "Gian Franco",
  school: "Asia Pacific College",
  course: "Computer Science",
  facts: ["Hobbies: Gym", "Likes: Music", "Likes: Lifting", "Likes: Boxing"]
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
document.getElementById("years").textContent = myStudent.yearsStudying();

// "Know more" reveals one more line each click
let shown = 0;
function knowMore() {
  const list = document.getElementById("know-list");
  const btn = document.getElementById("knowBtn");
  if (shown < me.facts.length) {
    const li = document.createElement("li");
    li.textContent = me.facts[shown];
    list.appendChild(li);
    shown++;
  }
  if (shown === me.facts.length) {
    btn.textContent = "That's me";
    btn.disabled = true;
  }
}