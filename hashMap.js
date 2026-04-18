export class HashMap {
    constructor() {
        this.loadFactor = 0.75;
        this.capacity = 16;
        this.buckets = new Array(this.capacity);
    };

    hash(key) {
        if (typeof key !== 'string') {
            throw new Error ('key must be a string');
        };

        let hashCode = 0;

        const primeNumber = 31;
        for (let i = 0; i < key.length; i++) {
        hashCode = (primeNumber * hashCode + key.charCodeAt(i)) % this.capacity;
    };

    return hashCode;
    };

    set (key, value) {
        const index = this.hash(key);

        if (!this.buckets[index]) {
            this.buckets[index] = [];
            this.buckets[index].push({key, value});
            this.checkLoadFactor();
            return;
        }

        else {
            const bucket = this.buckets[index];
            for (let i=0; i < bucket.length; i++) {
                if(bucket[i].key === key) {
                    bucket[i].value = value;
                    return;
                };
            };
            bucket.push({key, value});
            this.checkLoadFactor();
        };
    };

    get (key) {
        const index = this.hash(key);
        const bucket = this.buckets[index];

        if(!bucket) return null;

        for (let i=0; i<bucket.length; i++) {
            if (bucket[i].key === key) {
                return bucket[i].value;
            };
        };

        return null
    };

    has (key) {
        const index = this.hash(key);
        const bucket = this.buckets[index];

        if (!bucket) return false;

        for (let i=0; i<bucket.length; i++) {
            if (bucket[i].key === key) return true;
        };

        return false;
    };

    remove(key) {
        const index = this.hash(key);
        const bucket = this.buckets[index];

        if (!bucket) return false; 

        for (let i=0; i<bucket.length; i++) {
            if (bucket[i].key === key) {
                bucket.splice(i, 1);
                return true;
            };
        };

        return false;
    };

    length() {
        const buckets = this.buckets; 
        let total = 0;

        buckets.forEach((bucket) => {
            if (!bucket) return;
            for (let i=0; i<bucket.length; i++) {
                total++;
            };
        });

        return total;
    };

    clear() {
        this.buckets = new Array(this.capacity);
    };

    keys() {
        const buckets = this.buckets;
        const arr = [];

        buckets.forEach((bucket) => {
            if (!bucket) return;
            for (let i=0; i<bucket.length; i++) {
                arr.push(bucket[i].key);
            };
        })

        return arr;
    };

    values() {
        const buckets = this.buckets;
        const arr = [];

        buckets.forEach((bucket) => {
            if (!bucket) return;
            for (let i=0; i<bucket.length; i++) {
                arr.push(bucket[i].value);
            };
        })

        return arr;
    };

    entries() {
        const buckets = this.buckets;
        const arr = [];

        buckets.forEach((bucket) => {
            if (!bucket) return;
            for (let i=0; i<bucket.length; i++) {
                arr.push([bucket[i].key, bucket[i].value]);
            };
        })

        return arr;
    };

    resize() {
        const elements = this.entries();
        
        this.capacity *= 2;
        this.buckets = new Array(this.capacity);

        elements.forEach((element) => {
            this.set(element[0], element[1]);
        });
    };

    checkLoadFactor() {
        if (this.capacity * this.loadFactor < this.length()) {
            this.resize();
        };
    };

};