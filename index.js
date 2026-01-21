class Hashmap {
    constructor(capacity =  16, loadFactor = 0.75) {
        this.capacity = capacity;
        this.loadFactor = loadFactor;
        this.size = 0;
        this.buckets  = new Array(this.capacity).fill(null).map(() => [])
    }


_hash(key) {
   let hash = 0;
   const primeNumber = 31;

   for(let i = 0; i < key.length; i++){
    hash = primeNumber * hash + key.charCodeAt(i);
   }

   return hash % this.capacity;
}


add(key) {
    const addKey = this._hash(key);
    const bucket = this.buckets[addKey];

    if (bucket.includes(key)) return false;

    bucket.push(key);
    this.size++;

    if(this.size/ this.capacity > this.loadFactor){
        this._resize();
    }
}

_resize() {
    const oldBucket = this.buckets;

    this.capacity *= 2;
    this.buckets = new Array(this.capacity).fill(null).map(() => []);
    this.size = 0

    for (const bucket of oldBucket) {
    for( const key of bucket){
        this.add(key)
    }
}
}

has(key) {
    const hasItem = this._hash(key);
    const bucketItem = this.buckets[hasItem];

    for(const k of bucketItem) {
        if( k === key) {
            return true
        }
    }
    return false
}

remove(key) {
    const removeItem = this._hash(key);
    const bucketItem = this.buckets[removeItem];

    for(let i = 0; i < bucketItem.length; i++) {
        if(bucketItem[i] === key) {
            bucketItem.splice(i, 1);
            this.size--;
            return true;
        }
    }
    return false;
}

length() {
    return this.size;
}

clear() {
    this.buckets = new Array(this.capacity).fill(null).map(() => []);
    this.size = 0;
    console.log("Everything is Cleared!")
    return true;
}


keys() {
    let keyResult = [];

    for(const bucket of this.buckets){
        for(const key of bucket) {
            keyResult.push(key)
        }
    }
    return keyResult;
}


}


const test = new Hashmap();

test.add('apple', 'red')
test.add('banana', 'yellow')
test.add('carrot', 'orange')
test.add('dog', 'brown')
test.add('elephant', 'gray')
test.add('frog', 'green')
test.add('grape', 'purple')
test.add('hat', 'black')
test.add('ice cream', 'white')
test.add('jacket', 'blue')
test.add('kite', 'pink')
test.add('lion', 'golden')


console.log("Size:", test.size);          
console.log("Capacity:", test.capacity);   
console.log("Load:", test.size / test.capacity); 

test.add('apple', 'dark red');
test.add('banana', 'light yellow');
console.log("After overwrite size:", test.length()); // still 12


console.log("Has Key:", test.has("apple")); 

test.add('moon', 'silver');
console.log("After resize size:", test.length());     // 13
console.log("After resize capacity:", test.capacity); // 32
console.log("New load factor:", test.length() / test.capacity); //0.40625

console.log("Has moon:", test.has('moon'));

//console.log("Remove Key in Array:", test.remove("dog"));
console.log("Remove Key in Array:", test.remove("doggy"));

console.log("Keys : " , test.keys());
console.log("Length:" , test.length());
console.log("Clear:", test.clear());



