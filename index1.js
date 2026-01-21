class Hashmap {
    constructor(capacity = 16, loadFactor = 0.75) {
        this.capacity = capacity;
        this.loadFactor = loadFactor;
        this.size = 0;
        this.buckets = new Array(this.capacity).fill(null).map(() => [])
    }

    _hash(key) {
        let hash = 0;
        let primeNumber = 31;

        for(let i = 0; i < key.length; i++) {
            hash = primeNumber * hash + key.charCodeAt(i);
        }
        return hash % this.capacity;
    }
    
    set(key, value) {
        const setKey =  this._hash(key);
        const setBucket = this.buckets[setKey];

        for(const pair of setBucket){
            if( pair[0] === key) {
                pair[1] = value;
                return;
            }
        }

        setBucket.push([key, value]);
        this.size++;

        if(this.size / this.capacity > this.loadFactor){
            this._resize();
        }
    }

    _resize() {
        const oldbucket = this.buckets;

        this.capacity *= 2;
        this.buckets = new Array(this.capacity).fill(null).map(() => []);
        this.size = 0;

        for(const bucket of oldbucket){         //loop over oldbuckets and rehash and insert in new bucket, update size
            for(const [key, value] of bucket) {
                this.set(key, value);
            }
        }
    }

    get(key) {
        const getKey = this._hash(key);
        const getBucket = this.buckets[getKey];

        for(const [k, v] of getBucket){
            if( k === key) {
                return v;
            }
        }
        return undefined;
    }

    has(key) {
       const hasKey = this._hash(key);
       const hasBucket = this.buckets[hasKey];

       for(const [k] of hasBucket) {
        if(k === key) {
            return true;
        }
       }
       return false
    }


    length() {
        return this.size;
    }

    remove(key) {
        const removeKey = this._hash(key);
        const bucket = this.buckets[removeKey];

        for(let i = 0; i < bucket.length; i++) {
            if(bucket[i][0] === key ){
                bucket.splice(i, 1);
                console.log(this.entries());
                return true;
            }
        }
        return false;
    }

    clear() {
        this.buckets = new Array(this.capacity).fill(null).map(()=> []);
        this.size = 0;
        console.log("Now, the bucket is empty!")
        return true;
    }

    entries(){
        let result = [];
        for(const bucket of this.buckets){
            for(const [key, values] of bucket) {
                result.push([key, values])
            }
        }
        return result;
    }

    toArray() {
        return this.entries();
    }

    keys(){
        let keyResult = [];
        for(const bucket of this.buckets){
            for(const [key] of bucket){
                keyResult.push(key)
            }
        }
        return keyResult;
    }

    values() {
        let valueResult = [];
        for(const bucket of this.buckets){
            for(const [, values] of bucket){
                valueResult.push(values)
            }
        }
        return valueResult;
    }
}

const test = new Hashmap()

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


console.log("Size:", test.size);          
console.log("Capacity:", test.capacity);   
console.log("Load:", test.size / test.capacity); 

test.set('apple', 'dark red');
test.set('banana', 'light yellow');
console.log("After overwrite size:", test.length()); // still 12

console.log("Apple:", test.get('apple'));
console.log("Banana:", test.get('banana'));

console.log("Has Key:", test.has("apple")); 



test.set('moon', 'silver');
console.log("After resize size:", test.length());     // 13
console.log("After resize capacity:", test.capacity); // 32
console.log("New load factor:", test.length() / test.capacity); //0.40625

console.log("Has moon:", test.has('moon'));


console.log("Bucket List in Array:" , test.toArray());
console.log("Remove Key in Array:", test.remove("dog"));
console.log("Remove Key in Array:", test.remove("doggy"));
console.log("Length:" , test.length());
//console.log("Clear:", test.clear());
console.log("Full Bucket List after Clear:" , test.entries()); 

console.log("Full Bucket List:" , test.entries());
console.log("Keys : " , test.keys())
console.log("Values : " , test.values())
