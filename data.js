 
 const data ={
user1 : {name:"ABC",age:12,id:1},
user2: {name:"EFG",age:18,id:2},
user3: {name:"IJK",age:21,id:3}
}
console.log(typeof data);

// console.log(data.user2.name);


// // Print the age of user3.

// console.log(data.user3.age);


// // Print the id of user1.
// console.log(data.user1.id);


// // Print all details of user1.
// console.log(data.user1);

// // Count how many users are present in data.

console.log(Object.keys(data).length);
console.log(Object.keys(data));

//use a loop to print all user names
//for loop using in
for(let name in data){
    console.log(data[name].name);
}
//for loop using of
for (let value of Object.values(data)){
    console.log(value);
}
// for each loop
Object.values(data).forEach(element => {
    console.log(" ~ :90 ~ element:",element)
});

//use a loop to print all user ages
// for(let age in data){
//     console.log(data[age].age);
// }

//use a loop to print all user id
// Object.values(data).forEach(element =>{
//     console.log(" array:",element.id)
// });

// console.log(Object.keys(data));

//Store all users name in an array 
// const userNames = Object.values(data).map(user => user.name);
// console.log(userNames);





///Convert the user object into an array of user objects.

const usersArray = Object.values(data);
console.log(usersArray);

// Using map(), return an array of only user names.

const userName = Object.values(data).map(user => user.name);
console.log(userName);

// Using map(), return an array of user ages.


// Create an array of user id and name only.


// Convert user names to uppercase using map().
const array = Object.values(data).map(user => user.age)
console.log(array);


//Create an array of user id and name only.
const arr=usersArray.map(element=>{
    return{
        id:element.id,
        name:element.name
    }
});
console.log(arr);
 
const cities= ["Nagpur","Wardha","Amravti"]

const nameid = usersArray.map(element => {
    return {
        name :element.name.charAt(0).toUpperCase() +element.name.slice(1).toLowerCase(),
        id: element.id + 100,
        canVote:element.age >=18
    }
})
console.log(nameid);



//Add 5 years to each user’s age and return a new array.
const arr1=usersArray.map(element=>{
    return{
      
        age:element.age + 5
    }
});
console.log(arr1);

// Create an array of users with an extra property isAdult.
const usersWithIsAdult = Object.values(data).map(user => ({
 
  isAdult: user.age >= 18
}));

console.log(usersWithIsAdult);



//Return an array like:

// ["ABC (12)", "Def (18)", "Ghi (21)"]


const result = Object.values(data).map(
  user => `${user.name} (${user.age})`
);

console.log(result);



//Add a property canVote (true if age ≥ 18).
const canVote = Object.values(data).map(user => ({
 
  canVote: user.age >= 18
}));

console.log(canVote);

//Create an array of city names.
const city = Object.values(data).map(user => user.cities);
console.log(city);


canVote=Object.values(data).find(user => user.age >=18)
console.log("canvote",canVote);
