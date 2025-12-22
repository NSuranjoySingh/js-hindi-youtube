// array 

const myArray = [0,1,2,3,4,5]
//console.log(myArray[0])

const heros = ["Shaktiman","superman"]
const arr2 = new Array(1,2,3,4,5)
//console.log(heros)
//console.log(arr2)

// Array Methods 

// myArray.push(6)
// myArray.push(7)
// myArray.pop()
//myArray.unshift(9)
//myArray.shift()
// console.log(myArray.includes(9))
// console.log(myArray.indexOf(5))

// const newArr = myArray.join()
// console.log(myArray)
// console.log(newArr)
// console.log(typeof newArr)


// slice, splice
console.log("A",myArray)
const myn1 = myArray.slice(1,3)
console.log(myn1)
console.log("B",myArray) 

const myn2 = myArray.splice(1,3)
console.log("C", myArray)
console.log(myn2)