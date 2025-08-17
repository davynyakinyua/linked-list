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
        this.tail.nextNode = newNode;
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

        // if index is less than 0
        if(index < 0) return null;

        // if index is valid
        let count = 0;
        let current = this.head;

        // traverse the list
        while(current){
            if(count === index){
                return current.value;
            }
            count++;
            current = current.nextNode;
        }

        //if index is out of bound
        return null;

    }

    // removes the last element from the list
    pop (){
        // if the list is empty
        if(!this.head) return null;

        // if the list has one item
        if(this.head === this.tail){
            const value = this.head.value;
            this.head = null;
            this.tail = null;

            return value;
        }

        //  traverse to the second last node
        let current = this.head;
        // current.nextNode is truthy and is not the last item this.tail
        while(current.nextNode && current.nextNode !== this.tail){
            // current is now the second last node
            current = current.nextNode
        }

        // remove the last node
        const value = this.tail.value;
        current.nextNode = null;
        this.tail = current;

        return value;

    }

    // returns true if the passed in value is in the list and otherwise returns false.
    contains(value){
        let current = this.head;

        // traverse
        while(current){
            if(current.value === value){
                return true;
            }
            current = current.nextNode;
        }

        return false;
    }

    // returns the index of the node containing value, or null if not
    find (value){
        let current = this.head;
        let index = 0;

        // traverse
        while(current){
            if(current.value === value){
                return index;
            }
            index++;
            current = current.nextNode;
        }

        // if no result found
        return null;
    }


    removeAt (index){
        // if index is less than zero or list is empty
        if(index < 0 || !this.head){
            return null;
        }

        // if index is zero
        if(index === 0){
            return this.pop();
        }

        // if list has more items
        let current = this.head;
        let count = 0;

        // traverse 
        while(current && count < index -1){
            current = current.nextNode;
            count++;
        }

        // check for out of bounds
        if(!current || !current.nextNode) return null;

        // remove node at the specified index
        const  value = current.nextNode.value;
        current.nextNode = current.nextNode.nextNode;

        // update tail if necessary
        if(!current.nextNode){
            this.tail = current;
        }
        console.log(value);
        return value;
    }

      // represents your LinkedList objects as strings,
    toString (){
        // if empty
        if(!this.head) return '';

        let current = this.head;
        let values = [];
        
        // traversing through the list
        while(current){
            values.push(current.value);
            current = current.nextNode;
        }

        return values.join(' -> ');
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
console.log(myList.at(2));
console.log(myList.contains(1));
console.log(myList.find(3));
console.log(myList.removeAt(2));
console.log(myList.toString());
