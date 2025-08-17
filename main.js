console.log("Main.js");

import {LinkedList} from './scripts.js';

const myList = new LinkedList();

myList.append(1);
myList.append(2);
myList.append(3);
myList.prepend(0);

console.log(myList.toString());
console.log(myList.size());
console.log(myList.headNode());
console.log(myList.tailNode());
console.log(myList.at(2));
console.log(myList.contains(1));
console.log(myList.find(3));
console.log(myList.removeAt(2));
console.log(myList.toString());
