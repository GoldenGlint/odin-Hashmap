export { Hashmap };

class node{
    value;
    nextNode;
    constructor(value=null, nextNode=null){
        this.value=value;
        this.nextNode=nextNode;
    }
}

class LinkedList{
    head
    counter=0;
    constructor(head=null){
        this.head = head;
        this.counter = head ? 1 : 0;
    }
    
    append(value){
        let temp = new node(value);   // FIX 2: let, capital Node
        if (!this.head) {             // FIX 3: handle empty list
            this.head = temp;
            this.counter++;
            return;
        }
        let currNode = this.head;     // FIX 4: let
        while (currNode.nextNode) {   // FIX 5: nextNode not just currNode
            currNode = currNode.nextNode;
        }
        currNode.nextNode = temp;     // FIX 6: nextNode not next
        this.counter++;
    }

    prepend(value){
        let newHead=new node(value, this.head);
        this.head=newHead;
        this.counter++;
    }

    getSize(){
        return this.counter;
    }

    getHead(){
        if(!this.head){
            return undefined;
        }
        else{
            return this.head;
        }
    }

    tail(){      
        let currNode=this.head;
        if(!currNode){
            return undefined
        }
        while(currNode.nextNode){
            currNode=currNode.nextNode;
        }
        return currNode;
    }

    at(index){
        let currNode=this.head;
        if(!currNode){
            return undefined
        }
        let i=0;
        while(currNode){
            if(i==index){
                return currNode;
            }
            currNode=currNode.nextNode;
            i++;
        }
        return undefined;

    }

    pop(){
        let currNode=this.head;
        if(!currNode){
            return undefined
        }
        let data=this.head.value;
        this.head=currNode.nextNode;
        this.counter--;
        return data;
    }

    contains(value){
        let currNode=this.head;
        if(!currNode){
            return false;
        }
        while(currNode){
            if(currNode.value==value){
                return true;
            }
            currNode=currNode.nextNode;
        }
        return false;
    }

    findIndex(value){
        let currNode=this.head;
        if(!currNode){
            return -1;
        }
        let i=0;
        while(currNode){
            if(currNode.value==value){
                return i;
            }
            i++;
            currNode=currNode.nextNode;
        }
        return -1;;
    }

    toString() {
    if (!this.head) return "";   // empty list returns empty string

    let result = "";
    let current = this.head;

    while (current) {
        result += `( ${current.value} ) -> `;
        current = current.nextNode;
    }

    result += "null";
    return result;
    }
    

}



class Hashmap{
    #loadFactor=0.75;
    #capacity=16;
    #buckets=[];
    #counter=0;
    getCapacity() {
        return this.#capacity;
    }
    hash(key) {
        let hashCode = 0;

        const primeNumber = 31;
        for (let i = 0; i < key.length; i++) {
            hashCode = primeNumber * hashCode + key.charCodeAt(i);
        }

        return hashCode;
    } 
   set(key, value) {
        let index = this.hash(key) % this.#capacity;

        if (this.#buckets[index] === undefined) {
            this.#buckets[index] = new LinkedList();
            this.#buckets[index].append([key, value]);
            this.#counter++;

            if (this.#counter / this.#capacity > this.#loadFactor) {
                this.#resize();
            }

            return;
        }

        let currNode = this.#buckets[index].head;

        while (currNode) {

            if (currNode.value[0] === key) {
                currNode.value[1] = value;
                return;
            }

            currNode = currNode.nextNode;
        }

        this.#buckets[index].append([key, value]);
        this.#counter++;

        if (this.#counter / this.#capacity > this.#loadFactor) {
            this.#resize();
        }
    }

    #resize() {
        const oldBuckets = this.#buckets;

        this.#capacity *= 2;
        this.#buckets = [];
        this.#counter = 0;

        for (let bucket of oldBuckets) {

            if (bucket === undefined) {
                continue;
            }

            let currNode = bucket.head;

            while (currNode) {
                const key = currNode.value[0];
                const value = currNode.value[1];

                this.set(key, value);

                currNode = currNode.nextNode;
            }
        }
    }
    get(key){
        let index = this.hash(key) % this.#capacity;
        if(this.#buckets[index]===undefined){
            return null;
        }
        let currNode = this.#buckets[index].head;

        while (currNode) {
            if (currNode.value[0] === key) {
                return currNode.value[1]; // update existing key
                
            }

            currNode = currNode.nextNode;
        }

        return false;
       
    }
    
    has(key){
        let index = this.hash(key) % this.#capacity;
        if(this.#buckets[index]===undefined){
            return false;
        }
        let currNode = this.#buckets[index].head;

        while (currNode) {
            if (currNode.value[0] === key) {
                return true; // update existing key
                
            }

            currNode = currNode.nextNode;
        }

        return false;

    }

    remove(key){
        let index = this.hash(key) % this.#capacity;
        if(this.#buckets[index]===undefined){
            return false;
        }
        let currNode = this.#buckets[index].head;
        let prev=null;

        while (currNode) {

            if (currNode.value[0] === key) {
                if(prev==null){
                    this.#buckets[index].head=currNode.nextNode;
                }
                else{
                    prev.nextNode=currNode.nextNode;
                    
                }
                this.#buckets[index].counter--;
                this.#counter--;
                return true; // update existing key
            }
            prev=currNode;
            currNode = currNode.nextNode;
        }

        return false;

    }

    length(){
        return this.#counter;
    }

    clear(){
        this.#buckets=[];
        this.#counter=0;
    }

    keys(){
        let keyList=[];
        for(let i=0; i<this.#capacity; i++){

            if (this.#buckets[i] === undefined) {
                continue;
            }

            let currNode = this.#buckets[i].head;

            while (currNode) {
                keyList.push(currNode.value[0]);

                currNode = currNode.nextNode;
            }
        }
        return keyList;
    }

    values(){
        let valueList=[];
        for(let i=0; i<this.#capacity; i++){

            if (this.#buckets[i] === undefined) {
                continue;
            }

            let currNode = this.#buckets[i].head;

            while (currNode) {
                valueList.push(currNode.value[1]);

                currNode = currNode.nextNode;
            }
        }
        return valueList

    }

    entries(){
        let valueList=[];
        for(let i=0; i<this.#capacity; i++){

            if (this.#buckets[i] === undefined) {
                continue;
            }

            let currNode = this.#buckets[i].head;

            while (currNode) {
                valueList.push([currNode.value[0], currNode.value[1]]);

                currNode = currNode.nextNode;
            }
        }
        return valueList;

    }
    

}

const test= new Hashmap();

test.set('apple', 'red')
test.set('banana', 'yellow')
test.set('carrot', 'orange')
test.set('dog', 'brown')
test.set('elephant', 'gray')
test.set('frog', 'green')
test.set('grape', 'purple')
test.set('hat', 'black')
test.set('ice cream', 'white')
test.set('jacket', 'blue')
test.set('kite', 'pink')
test.set('lion', 'golden')