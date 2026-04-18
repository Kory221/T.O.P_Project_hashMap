import {HashMap} from './hashMap.js';

const test = new HashMap();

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
test.set('lion', 'golden');

console.log ('load after adding 12 elements: ', test.length()/test.capacity);
console.log ('our first 12 entries: ', test.entries());



//overwriting some nodes
test.set('banana', 'jaune');
test.set('dog', 'mauve');

console.log ('overwrite "dog" & "banana", our new entries: ', test.entries());


//exceed load factor
test.set('moon', 'silver')
console.log ('new load after adding one more element: ', test.length()/test.capacity);

//overwtrite again

test.set('jacket', 'marron');
test.set('grape', 'mauve');


console.log ('overwrite "jacket" & "grape", our entries now: ', test.entries());
console.log('test get(lion): ', test.get('lion'));
console.log('test has(kite): ', test.has('kite'));
console.log('test has(thiep): ', test.has('thiep'));
console.log('test length: ', test.length());
console.log('test keys(): ', test.keys());
console.log('test values(): ', test.values());
console.log('test entries(): ', test.entries());

test.remove('dog');
console.log('test remove(dog), our entries become: ', test.entries());

console.log('our buckets before clear(): ', test.buckets);
test.clear();
console.log('test clear(), our buckets become: ', test.buckets);