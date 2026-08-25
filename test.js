import { Hashmap } from "./Hashmap.js";

const test = new Hashmap();

console.log("=== POPULATING HASHMAP ===");

test.set("apple", "red");
test.set("banana", "yellow");
test.set("carrot", "orange");
test.set("dog", "brown");
test.set("elephant", "gray");
test.set("frog", "green");
test.set("grape", "purple");
test.set("hat", "black");
test.set("ice cream", "white");
test.set("jacket", "blue");
test.set("kite", "pink");
test.set("lion", "golden");

console.assert(test.length() === 12, "❌ length should be 12");
console.log("Length:", test.length());
console.log("Capacity:", test.getCapacity());


// -------------------------------------
// TEST GET
// -------------------------------------

console.log("\n=== GET TESTS ===");

console.assert(test.get("apple") === "red", "❌ apple should be red");
console.assert(test.get("dog") === "brown", "❌ dog should be brown");
console.assert(test.get("lion") === "golden", "❌ lion should be golden");

console.log("apple:", test.get("apple"));
console.log("dog:", test.get("dog"));


// -------------------------------------
// TEST HAS
// -------------------------------------

console.log("\n=== HAS TESTS ===");

console.assert(test.has("apple") === true, "❌ should contain apple");
console.assert(test.has("banana") === true, "❌ should contain banana");
console.assert(test.has("pizza") === false, "❌ should not contain pizza");


// -------------------------------------
// OVERWRITE EXISTING KEYS
// -------------------------------------

console.log("\n=== OVERWRITE TEST ===");

test.set("apple", "green");
test.set("banana", "brown");

console.assert(test.get("apple") === "green", "❌ apple should now be green");
console.assert(test.get("banana") === "brown", "❌ banana should now be brown");

console.assert(
    test.length() === 12,
    "❌ overwriting should NOT increase length"
);

console.assert(
    test.getCapacity() === 16,
    "❌ overwriting should NOT change capacity"
);

console.log("Length after overwrite:", test.length());
console.log("Capacity after overwrite:", test.getCapacity());


// -------------------------------------
// RESIZE TEST
// -------------------------------------

console.log("\n=== RESIZE TEST ===");

test.set("moon", "silver");

console.assert(
    test.length() === 13,
    "❌ length should now be 13"
);

console.assert(
    test.getCapacity() === 32,
    "❌ capacity should double from 16 to 32"
);

console.log("Length after adding moon:", test.length());
console.log("Capacity after adding moon:", test.getCapacity());


// Make sure old entries survived resizing

console.assert(test.get("apple") === "green", "❌ apple lost after resize");
console.assert(test.get("lion") === "golden", "❌ lion lost after resize");
console.assert(test.get("moon") === "silver", "❌ moon missing after resize");


// -------------------------------------
// REMOVE TEST
// -------------------------------------

console.log("\n=== REMOVE TEST ===");

console.assert(test.remove("dog") === true, "❌ dog should be removed");
console.assert(test.has("dog") === false, "❌ dog should no longer exist");
console.assert(test.length() === 12, "❌ length should decrease");

console.assert(
    test.remove("does not exist") === false,
    "❌ removing nonexistent key should return false"
);


// -------------------------------------
// KEYS
// -------------------------------------

console.log("\n=== KEYS ===");

console.log(test.keys());

console.assert(
    test.keys().includes("apple"),
    "❌ keys should contain apple"
);

console.assert(
    test.keys().includes("moon"),
    "❌ keys should contain moon"
);


// -------------------------------------
// VALUES
// -------------------------------------

console.log("\n=== VALUES ===");

console.log(test.values());

console.assert(
    test.values().includes("silver"),
    "❌ values should contain silver"
);


// -------------------------------------
// ENTRIES
// -------------------------------------

console.log("\n=== ENTRIES ===");

console.log(test.entries());


// -------------------------------------
// CLEAR
// -------------------------------------

console.log("\n=== CLEAR TEST ===");

test.clear();

console.assert(test.length() === 0, "❌ length should be 0 after clear");
console.assert(test.has("apple") === false, "❌ apple should be gone");

console.log("Length after clear:", test.length());

console.log("\n✅ Tests finished");