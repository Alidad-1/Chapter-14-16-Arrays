// Chapter # 14    "ARRAYS"
// Question # 1
let student_name = [];
console.log(student_name);

// Question # 2
let object_notation_arr = new Array();
console.log(object_notation_arr);

//Question # 3 
let string_array = ["apple", "Orange", "Banana"];
console.log(string_array);

// Question # 4
let number_array = [2, 3, 3, 4, 5];
console.log(number_array);

// Question # 5 
let boolean_array = [true , false , true];
console.log(boolean_array);

// Question # 6 
let mixed_array = ["fruite", "vegitables", 300, true, "this a mixed array because it has multiple types of data"];
console.log(mixed_array);

// Question # 7
let education_array = ["SSC", "HSC", "BSC", "BS", "BCOM", "MS", "M.Phil", "PHD"];
document.write(`1) ${education_array[0]} <br>`);
document.write(`2) ${education_array[1]} <br>`);
document.write(`3) ${education_array[2]} <br>`);
document.write(`4) ${education_array[3]} <br>`);
document.write(`5) ${education_array[4]} <br>`);
document.write(`6) ${education_array[5]} <br>`);

// Question # 8
let student_Name = [prompt("Enter your name"), prompt("Enter your name"), prompt("Enter your name")];
let student_obtained_score = [Number(prompt("Enter your Scroe")),Number(prompt("Enter your Scroe")),Number(prompt("Enter your Scroe")) ]
let student_score = [(student_obtained_score[0]/500)*100,(student_obtained_score[1]/500)*100,(student_obtained_score[2]/500)*100];
document.write(`score of ${student_Name[0]} is ${student_obtained_score[0]}. Percentage is ${student_score[0]}% <br>`);
document.write(`score of ${student_Name[1]} is ${student_obtained_score[1]}. Percentage is ${student_score[1]}% <br>`);
document.write(`score of ${student_Name[2]} is ${student_obtained_score[2]}. Percentage is ${student_score[2]}% <br>`);




    // Question # 9 
    let color = ["Red", "Green", "Blue"];
    document.write(`${color} <br>`);
    color.unshift(prompt('Enter the color which you want to add the begning'));
    document.write(`${color} <br>`);
    color.push(prompt('Enter the color which you wnat to add the end of array'));
    document.write(`${color} <br>`);
    color.unshift(prompt('Enter the color which you want to add at the start'),prompt('Enter the color which you want to add at the start'));
    document.write(`${color} <br>`);
    color.shift();
    document.write(`${color} <br>`);
    color.pop();
    document.write(`${color} <br>`);
    color.splice(Number(prompt('at which index you want to add color')),0,prompt('Enter the color name you want to add'));
    document.write(`${color} <br>`);
    color.splice(Number(prompt('from which index you want to start deleting')),Number(prompt('How many index you want to delete from the color array')));
    document.write(`${color} <br>`);
    
    // Question # 10 
    let sort_array = [Number(prompt('Enter first score')),Number(prompt('Enter second score')), Number(prompt('Enter Third score'))];
    sort_array.sort();
document.write(sort_array);
    
    
    








// Question # 11 
    let citites = ["lahore", "Islamabad" , "karachi", "Hydearabad"];
    document.write(`${citites} <br>`);
    let selected_citites = citites.slice(1,2);
    document.write(selected_citites);


    // Question # 12
     let sentence_join = ['This ', 'is ', 'my ', 'cat '];
     document.write(`${sentence_join} <br>`);
    let result = sentence_join.join('');
    document.write(result);

// Question # 13 
let fifo_Array = [];
fifo_Array.push('Mouse');
fifo_Array.push('keyboard');
fifo_Array.push('printer');
document.write(`${fifo_Array} <br>`);
document.write(`shifted nikal diya ${fifo_Array.shift()} <br> `)
document.write(`shifted nikal diya ${fifo_Array.shift()} <br> `)

document.write(fifo_Array);

 // Question # 14 
let Alter_array = [];
Alter_array.push(`apple`);
Alter_array.push(`banana`);
Alter_array.push(`mango`);
document.write( `${Alter_array}<br>`);
document.write(`<br> ${Alter_array.pop() } is out`)
document.write(`<br> ${Alter_array.pop() } is out`)

document.write(`<br> ${Alter_array}`)


// Question # 15

var manufacturers = ["Apple", "Samsung", "Motorola", "Nokia", "Sony", "Haier"];


document.write("<label>Choose a Manufacturer: </label>");
document.write("<select>");

document.write("<option>" + manufacturers[0] + "</option>");
document.write("<option>" + manufacturers[1] + "</option>");
document.write("<option>" + manufacturers[2] + "</option>");
document.write("<option>" + manufacturers[3] + "</option>");
document.write("<option>" + manufacturers[4] + "</option>");
document.write("<option>" + manufacturers[5] + "</option>");

document.write("</select>");