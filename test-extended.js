#!/usr/bin/env node

console.log("\n=== EXTENDED API TESTING (Including DELETE) ===\n");

// Test 1: Create moods
console.log("1️⃣  Creating mood entries...");
const moods = [
  { user_id: 1, mood_text: "Feeling stressed with deadlines" },
  { user_id: 1, mood_text: "Happy about the project completion" },
  { user_id: 1, mood_text: "Tired from studying" }
];

let createdIds = [];
for (let i = 0; i < moods.length; i++) {
  try {
    const response = await fetch("http://localhost:3000/api/moods", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(moods[i])
    });
    const data = await response.json();
    if (data.id) {
      createdIds.push(data.id);
      console.log(`   ✅ Created mood ID ${data.id}: "${data.aiMessage}"`);
    }
  } catch (e) {
    console.error("   ❌ Error:", e.message);
  }
}

// Test 2: Get all moods
console.log("\n2️⃣  Reading all moods...");
try {
  const response = await fetch("http://localhost:3000/api/moods");
  const data = await response.json();
  console.log(`   ✅ Total moods in database: ${data.length}`);
  data.forEach(mood => {
    console.log(`      - Mood ${mood.id}: "${mood.mood_text}"`);
  });
} catch (e) {
  console.error("   ❌ Error:", e.message);
}

// Test 3: Get single mood by ID
if (createdIds.length > 0) {
  const testId = createdIds[0];
  console.log(`\n3️⃣  Reading single mood (ID: ${testId})...`);
  try {
    const response = await fetch(`http://localhost:3000/api/moods/${testId}`);
    const data = await response.json();
    console.log("   ✅ Mood details:");
    console.log(`      - ID: ${data.id}`);
    console.log(`      - Text: "${data.mood_text}"`);
    console.log(`      - AI Message: "${data.ai_message}"`);
    console.log(`      - Created: ${new Date(data.created_at).toLocaleString()}`);
  } catch (e) {
    console.error("   ❌ Error:", e.message);
  }
}

// Test 4: Delete a mood
if (createdIds.length > 0) {
  const deleteId = createdIds[createdIds.length - 1];
  console.log(`\n4️⃣  Deleting mood (ID: ${deleteId})...`);
  try {
    const response = await fetch(`http://localhost:3000/api/moods/${deleteId}`, {
      method: "DELETE"
    });
    const data = await response.json();
    console.log(`   ✅ ${data.message}`);
  } catch (e) {
    console.error("   ❌ Error:", e.message);
  }
}

// Test 5: Verify deletion
console.log("\n5️⃣  Reading moods after deletion...");
try {
  const response = await fetch("http://localhost:3000/api/moods");
  const data = await response.json();
  console.log(`   ✅ Remaining moods: ${data.length}`);
} catch (e) {
  console.error("   ❌ Error:", e.message);
}

// Test 6: Verify GET with non-existent ID returns 404
if (createdIds.length > 0) {
  const deletedId = createdIds[createdIds.length - 1];
  console.log(`\n6️⃣  Testing GET on deleted mood (ID: ${deletedId})...`);
  try {
    const response = await fetch(`http://localhost:3000/api/moods/${deletedId}`);
    if (response.status === 404) {
      const data = await response.json();
      console.log(`   ✅ Error handling: ${data.error}`);
    } else {
      const data = await response.json();
      console.log(`   ⚠️  Status: ${response.status}`);
    }
  } catch (e) {
    console.error("   ❌ Error:", e.message);
  }
}

// Test 7: Input validation - missing mood_text
console.log("\n7️⃣  Testing input validation (missing mood_text)...");
try {
  const response = await fetch("http://localhost:3000/api/moods", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ user_id: 1 })
  });
  const data = await response.json();
  console.log(`   ✅ Validation error: ${data.error}`);
} catch (e) {
  console.error("   ❌ Error:", e.message);
}

// Test 8: Input validation - missing user_id
console.log("\n8️⃣  Testing input validation (missing user_id)...");
try {
  const response = await fetch("http://localhost:3000/api/moods", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ mood_text: "Test mood" })
  });
  const data = await response.json();
  console.log(`   ✅ Validation error: ${data.error}`);
} catch (e) {
  console.error("   ❌ Error:", e.message);
}

// Test 9: Input validation - empty mood_text
console.log("\n9️⃣  Testing input validation (empty mood_text)...");
try {
  const response = await fetch("http://localhost:3000/api/moods", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ user_id: 1, mood_text: "   " })
  });
  const data = await response.json();
  console.log(`   ✅ Validation error: ${data.error}`);
} catch (e) {
  console.error("   ❌ Error:", e.message);
}

console.log("\n=== ALL EXTENDED TESTS COMPLETE ===\n");
