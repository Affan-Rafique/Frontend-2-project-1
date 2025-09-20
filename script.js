/** @format */

let arr = [
    { id: 1, name: "john", age: "18", profession: "developer" },
    { id: 2, name: "jack", age: "20", profession: "developer" },
    { id: 3, name: "karen", age: "19", profession: "admin" },
];

function PrintDeveloperbyMap() {
    //Write your code here , just console.log
    arr.map((item) => {
        if (item.profession == "developer") {
            console.log(item);
        }
    });
}

function PrintDeveloperbyForEach() {
    //Write your code here , just console.log
    arr.forEach((item) => {
        if (item.profession == "developer") {
            console.log(item);
        }
    });
}

function addData() {
    //Write your code here, just console.log
    let newemployee={
        id:4,
        name:"susan",
        age:"20",
        profession:"intern"
    }
    arr.push(newemployee);
    console.log(arr);
}

function removeAdmin() {
    //Write your code here, just console.log
    for(let ch of arr)
    {
        if(ch.profession=="admin")
        {
            arr.pop(ch)
        }
    }
    console.log(arr);
}

function concatenateArray() {
    //Write your code here, just console.log
    let newEmployees = [
    { id: 4, name: "alice", age: "23", profession: "designer" },
    { id: 5, name: "bob", age: "24", profession: "developer" },
    { id: 6, name: "charlie", age: "25", profession: "manager" },
  ];

  let updatedArray = arr.concat(newEmployees);
  console.log("Concatenated Employee List:", updatedArray);
}
