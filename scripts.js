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
            return;
        }

        let current = this.head;

        // if the list is not empty
        // traverse to the last node
        while(current.next){
            current = current.next;
        }

        current.next = newNode;

    }

    // adds a new node containing value to the start of the list
    prepend (value){

        let newNode = new Node(); //assign new node from node class

        newNode.value = value; // assign value

        // if the list is empty
        if(!this.head){
            this.head = newNode;
            return
        }

        // if the list is not empty
        newNode.next = this.head;
        this.head = newNode;

    }

    // returns the total number of nodes in the list
    size (){

    }

    // returns the first node in the list
    head (){

    }

    // returns the last node in the list
    tail (){

    }

    // returns the node at the given index
    at (index){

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

    // represents your LinkedList objects as strings,
    toString (){
        
    }
}