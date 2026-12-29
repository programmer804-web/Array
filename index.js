// Array
// - push() — End mein item add karta hai.
// - pop() — Last item remove karta hai.
// - shift() — First item remove karta hai.
// - unshift() — Start mein item add karta hai.
// - splice() — Items add, remove ya replace karta hai.
// - slice() — Array ka kuch hissa copy karke new array banata hai.
// Important:
// - splice() original array change karta hai.
// - slice() original array change nahi karta.
// let Array = [1,2,3,4,5]
// console.log(Array.splice(1,3));
// console.log(Array.slice(1,3));
// console.log(Array);

// const age = [12,34,56,44,33,23]
// const sub = ['Eng','CS','CA','Phy','Bio','SE']
// console.log(age.includes(10)); //flase because 10 is not in age arrray
// console.log(age.indexOf(12)); //index is [0]
// age.push(99)  
// age.pop()
// age.unshift(100)
// age.shift()
// age.concat(sub)
// console.log(age.concat(sub));  //joining two array and make a new one 

// console.log(age[3]);
// console.log(age.at(4));

// this is bad method
// const arr1 = ['c++','js','php','SQL','C#']
// const arr2 = ['Java','python','Dart','C']
// arr1.push(arr2)
// console.log(arr1[5][3]);

// spreed Operator(...)
// const arr1 = ['c++','js','php','SQL','C#']
// const arr2 = ['Java','python','Dart','C']

// const arr3 = [...arr1,...arr2]
// console.log(arr3);

// const new_arr = [1,2,3,4, [5,4,3],8,6,[4,5,[5,4,9]]]
// const arr2 = new_arr.flat(Infinity)
// console.log(arr2);

// console.log(Array.isArray("Imran"));
console.log(Array.from("Imran"));
console.log(Array.from({name: 'imran'}));

