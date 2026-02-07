#!/usr/bin/env node

console.log("\n=== TESTING MENTAL HEALTH API ===\n");

// Test 1: Health Check
console.log("1️⃣  Testing GET / (Health Check)");
try {
  const response1 = await fetch("http://localhost:3000/");
  const data1 = await response1.json();
  console.log("✅ Status:", data1.status);
  console.log("📝 Message:", data1.message);
} catch (e) {
  console.error("❌ Error:", e.message);
}

// Test 2: Get all moods (initially empty)
console.log("\n2️⃣  Testing GET /api/moods (Read all)");
try {
  const response2 = await fetch("http://localhost:3000/api/moods");
  const data2 = await response2.json();
  console.log("✅ Moods returned:", data2.length || 0);
  console.log("📊 Data:", JSON.stringify(data2, null, 2));
} catch (e) {
  console.error("❌ Error:", e.message);
}

// Test 3: Create a mood entry
console.log("\n3️⃣  Testing POST /api/moods (Create mood)");
try {
  const payload = {
    user_id: 1,
    mood_text: "Feeling overwhelmed with exams"
  };
  const response3 = await fetch("http://localhost:3000/api/moods", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
  const data3 = await response3.json();
  console.log("✅ Response:", JSON.stringify(data3, null, 2));
} catch (e) {
  console.error("❌ Error:", e.message);
}

// Test 4: Create another mood
console.log("\n4️⃣  Testing POST /api/moods (Create second mood)");
try {
  const payload = {
    user_id: 1,
    mood_text: "Feeling happy and accomplished"
  };
  const response4 = await fetch("http://localhost:3000/api/moods", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
  const data4 = await response4.json();
  console.log("✅ Response:", JSON.stringify(data4, null, 2));
} catch (e) {
  console.error("❌ Error:", e.message);
}

// Test 5: Get all moods again
console.log("\n5️⃣  Testing GET /api/moods (Get all moods)");
try {
  const response5 = await fetch("http://localhost:3000/api/moods");
  const data5 = await response5.json();
  console.log("✅ Total moods:", data5.length);
  console.log("📊 Data:", JSON.stringify(data5, null, 2));
} catch (e) {
  console.error("❌ Error:", e.message);
}

// Test 6: Input validation
console.log("\n6️⃣  Testing input validation (empty mood_text)");
try {
  const payload = {
    user_id: 1,
    mood_text: ""
  };
  const response6 = await fetch("http://localhost:3000/api/moods", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
  const data6 = await response6.json();
  console.log("✅ Validation response:", JSON.stringify(data6, null, 2));
} catch (e) {
  console.error("❌ Error:", e.message);
}

console.log("\n=== TESTS COMPLETE ===\n");
