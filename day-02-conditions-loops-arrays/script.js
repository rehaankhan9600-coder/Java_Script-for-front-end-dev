// 1. if / else if / else
const marks = 75;
if (marks >= 90) {
  console.log("Grade A");
} else if (marks >= 60) {
  console.log("Grade B");
} else {
  console.log("Keep practicing");
}

// 2. for loop
for (let i = 1; i <= 5; i++) {
  console.log("Count:", i);
}

// 3. Arrays
const skills = ["HTML", "CSS", "JavaScript"];
skills.push("Java");
console.log(skills);
console.log("Total skills:", skills.length);

// 4. Loop through an array
for (let i = 0; i < skills.length; i++) {
  console.log(i + 1 + ". " + skills[i]);
}

// 5. forEach (shorter way)
skills.forEach((skill) => console.log("I know", skill)); 