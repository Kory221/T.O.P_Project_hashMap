class HashMap {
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
            this.buckets[index].push({key, value})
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
            if(bucket[i].key === key) return true;
        };

        return false;
    };

};