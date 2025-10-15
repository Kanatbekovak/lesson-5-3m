

// const person = {
//     name:"Bruno";
//     lastname:"Brinino";
//     isDev:true;

// };

// const { name,lastname: lastnameFrom,isDev} = person;
// console.log(lastnameFrom,isDev);

// const array = ["first","second","third"];
// const [third,second,first] = array;
// console.log(third,second,first);

// const obg1 = {
//     name:'Kaniet',
//     lastname:"Opiera",
// };

// const obg2 = {
//     isDev: true,
//     from: "geeksStudio",
//     ...obg1,
// };
// console.log(obg1,obg2);

// const func = (...param) => {
//     console.log(param);
    
// }
//  func(1, 2, 3, 4, 5, 6);


// const person = {
//     name: {
//         fullname: 'Kaniet',
//         lastname:"Kanatbekova",
//     },
//     isDev:true
// }

// console.log(person.name.lastname?.trim());


//dz1

const user = {
    id: 101,
    name: "user",
    age: 28,
    job: "Frontend Developer",
    skills: {programming: ["JavaScript", "TypeScript", "React"],softSkills: ["communication", "teamwork"],},
    contacts: {email: "user@example.com",phone: "+996555123456",},
};

// С помощью деструктуризации извлеките name, age и job.

// Извлеките массив programming и выведите первый навык (JavaScript) в консоль.

// Используйте rest-оператор, чтобы собрать все softSkills в отдельную переменную и вывести их.????

// Проверьте, есть ли у пользователя адрес (address) с помощью optional chaining (?.). Если нет, выведите "Адрес не указан".

const {name: nameFrom,age,job: jobFrom} = user;
console.log(nameFrom,age,jobFrom);

const programm = ["JavaScript", "TypeScript", "React"];
const [JavaScript] = programm;
console.log(JavaScript);

const { softSkills } = user.skills;
const [...skillsAB] = softSkills;
console.log(skillsAB);

// console.log(user.address?.trim());
const address = user.address?.trim();

if (address) {
  console.log(address);
} else {
  console.log("Адрес не указан");
};



//dz2

const users = [
    { name: "user1", age: 29, address: { city: "Bishkek" } },
    { name: "user2", age: 23 },
    { name: "user3", age: 35, address: { city: "Madrid" } },
];


// Используя map, создайте новый массив, где для каждого пользователя будет свойство city, а если его нет — Город не указан.

// Используйте ??, чтобы вместо undefined подставлять "Неизвестно".




const userCity = users.map((user) => {
    let marr = undefined;

  if(marr ?? user) {
    return{...user,city:"Город не указан"}
  }else {
    return{...user,city: user.address?.city,}
  }
});

console.log(userCity);


// dz3

// Создайте функцию calculateSum, которая принимает первый аргумент multiplier, а остальные числа собирает с помощью rest ...
//  и возвращает их сумму, умноженную на multiplier

// function calculateSum (multiplier) {

//     const multiplier = 5;
//     const calculateSum = [1, 4, 4, 8, 3, 15]
//     const sum = numbers.reduce((acc, curr) => acc + curr, 0);
//     return sum * multiplier;
// };

// console.log(calculateSum());

function calculateSum(multiplier) {
    // const multiplier = 5;
    const numbers = [1, 4, 4, 8, 3, 15];

    const sum = numbers.reduce((acc, curr) => acc + curr, 0);
    return sum * multiplier;
}

console.log(calculateSum(5)); 
