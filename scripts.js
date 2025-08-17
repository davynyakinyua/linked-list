console.log("linked list");

// class for nodes
class Node {
    constructor (){
        this.value = null;
        this.nextNode = null;
    }
}


// class for the linked list
class LinkedList {
    constructor(){
        this.head = null;
        this.tail = null;
    }
    
    // adds a new node containing value to the end of the list
    append(value){
        let newNode = new Node();

        newNode.value = value;

        // if the list is empty
        if(!this.head){
            this.head = newNode;
            this.tail = newNode;
            return;
        }

        let current = this.head;

        // if the list is not empty
        this.tail.nextnode = newNode;
        this.tail = newNode;

    }

    // adds a new node containing value to the start of the list
    prepend (value){

        let newNode = new Node(); //assign new node from node class

        newNode.value = value; // assign value

        // if the list is empty
        if(!this.head){
            this.head = newNode;
            this.tail = newNode;
            return
        }

        // if the list is not empty
        newNode.nextNode = this.head;
        this.head = newNode;

    }

    // represents your LinkedList objects as strings,
    toString (){
        // if empty
        if(!this.head) return;

        let current = this.head;
        let values = [];
        
        // traversing through the list
        while(current){
            values.push(current.value);
            current = current.nextNode;
        }

        return values.join(' -> ');
    }

    // returns the total number of nodes in the list
    size (){
        // store number of list items
        let count = 0;

        let current = this.head;

        // traverse throught the list
        while(current){
            count ++;
            current = current.nextNode;
        }

        return count;

    }

    // returns the first node in the list
    headNode (){
        return this.head ? this.head.value : null;

    }

    // returns the last node in the list
    tailNode (){
        return this.tail ? this.tail.value : null;
    }

    // returns the node at the given index
    at (index){
        console.log(index);
    }

    // removes the last element from the list
    pop (){

    }

    // returns true if the passed in value is in the list and otherwise returns false.
    contains(value){

    }

    // returns the index of the node containing value, or null if not
    find (value){

    }

   
}

const myList = new LinkedList();

myList.append(1);
myList.append(2);
myList.append(3);
myList.prepend(0);

console.log(myList.toString());
console.log(myList.size());
console.log(myList.headNode());
console.log(myList.tailNode());
