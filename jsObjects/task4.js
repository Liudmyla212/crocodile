const person = {
  firstName: "Olena",
  lastName: "Koval",
  age: 21,
};
person.email = "olena.koval@example.com";
delete person.age;
console.log(person);