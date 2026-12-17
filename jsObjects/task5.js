const users = [
  { name: "Olena", email: "olena@example.com", age: 21 },
  { name: "Taras", email: "taras@example.com", age: 25 },
  { name: "Iryna", email: "iryna@example.com", age: 19 },
];
for (const { name, email, age } of users) {
  console.log(name, email, age);
}