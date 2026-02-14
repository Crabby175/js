const users = [
{ id: 1, name: "Anna", age: 22, city: "Moscow", isActive: true },
{ id: 2, name: "Oleg", age: 17, city: "Kazan", isActive: false },
{ id: 3, name: "Ivan", age: 30, city: "Moscow", isActive: true },
{ id: 4, name: "Maria", age: 25, city: "Sochi", isActive: false }
];

function getActiveUsers(usersArray) {
  return usersArray.filter(user => user.isActive === true);
}
console.log(getActiveUsers(users));

const getUserNames = (usersArray) => usersArray.map(user => user.name);
console.log(getUserNames(users));

const findUserById = (usersArray, id) => usersArray.find(user => user.id === id) || null;
console.log(findUserById(users, 2)); 
console.log(findUserById(users, 220)); 

const getUsersStatistics = (usersArray) => {
  const total = usersArray.length;
  const active = usersArray.filter(user => user.isActive).length;
  const inactive = total - active;
  return { total, active, inactive };
};
console.log(getUsersStatistics(users)); 

const getAverageAge = (usersArray) => {
  if (usersArray.length === 0) return 0;
  const totalAge = usersArray.reduce((sum, user) => sum + user.age, 0);
  return totalAge / usersArray.length;
};
console.log(getAverageAge(users)); 

const groupUsersByCity = (usersArray) => {
  return usersArray.reduce((acc, user) => {
    const city = user.city;
    if (!acc[city]) {
      acc[city] = [];
    }
    acc[city].push(user);
    return acc;
  }, {});
};
console.log(groupUsersByCity(users));