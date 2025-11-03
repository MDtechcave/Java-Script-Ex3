let colors = [];
colors.push("red", "green", "blue");
    console.log(colors);

let numbers = [10, 20, 30, 40, 50];

let lastColor = colors.pop();
console.log ("Removed color:", lastColor);
console.log(colors);

colors.unshift("purple");
console.log(colors);

console.log("Length of colors array:", colors.length);   
console.log("Length of numbers array:", numbers.length);
