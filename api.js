const allUsers = [
    { firstname: 'John',  lastname: 'Smith',     score: 10 },
    { firstname: 'Anna',  lastname: 'Brown',     score: 15 },
    { firstname: 'Mike',  lastname: 'Johnson',   score: 20 },
    { firstname: 'Kate',  lastname: 'Wilson',    score: 12 },
    { firstname: 'Bob',   lastname: 'Miller',    score: 18 },
    { firstname: 'Lisa',  lastname: 'Taylor',    score: 22 },
    { firstname: 'Tom',   lastname: 'Anderson',  score: 9  },
    { firstname: 'Sara',  lastname: 'Thomas',    score: 13 },
    { firstname: 'Alex',  lastname: 'Jackson',   score: 17 },
    { firstname: 'Adam',  lastname: 'Turner',    score: 19 },
    { firstname: 'Jake',  lastname: 'Brooks',    score: 14 },
    { firstname: 'Tara',  lastname: 'Brigs',     score: 16 },
    { firstname: 'Lana',  lastname: 'Scott',     score: 11 },
    { firstname: 'Sara',  lastname: 'Boyd',score: 21 },
    { firstname: 'Zoe',   lastname: 'Myers',    score: 23 },
    { firstname: 'Max',   lastname: 'Hass',    score: 8  },
    { firstname: 'Emma',  lastname: 'Stone',     score: 25 },
    { firstname: 'Mark',  lastname: 'Five',     score: 7  },
    { firstname: 'Kent',  lastname: 'Carter',   score: 24 },
    { firstname: 'Brad',  lastname: 'Nolan',     score: 5  }
];

function fetchUsers() {
    return new Promise(function (resolve) {
        setTimeout(function () {
            const copy = allUsers.slice();
            const result = [];

            while (result.length < 10 && copy.length > 0) {
                const index = Math.floor(Math.random() * copy.length);
                const user = copy.splice(index, 1)[0];
                result.push(user);
            }

            resolve(result);
        }, 1000);
    });
}

function getNewUsers() {
    return allUsers.slice(0, 5);
}