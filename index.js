

function whosPaying(names) {
    // Pick a random index
    let randomIndex = Math.floor(Math.random() * names.length);
    
    // Get the name at that index
    let chosenPerson = names[randomIndex];
    
    // Return the formatted string
    return chosenPerson + " is going to buy lunch today!";
}
let names = ["Angela", "Ben", "Jenny", "Michael", "Chloe"];
let result = whosPaying(names);
console.log(result);