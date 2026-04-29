#JavaScript Basic Concepts – Assignment

1) What is the difference between `null` and `undefined`?

JavaScript-এ `undefined` মানে হলো কোনো ভ্যারিয়েবল ডিক্লেয়ার করা হয়েছে কিন্তু তাকে এখনো কোনো মান দেওয়া হয়নি। এটি JavaScript নিজে থেকে সেট করে দেয়।

অন্যদিকে `null` মানে ইচ্ছাকৃতভাবে খালি মান নির্ধারণ করা। অর্থাৎ প্রোগ্রামার নিজে বুঝিয়ে দেয় যে এখানে কোনো মান নেই।

 `undefined` → মান দেওয়া হয়নি (automatic)
 `null` → ইচ্ছা করে খালি রাখা হয়েছে (intentional)

---
2) What is the use of `map()` function in JavaScript? How is it different from `forEach()`?

`map()` হলো একটি array method যা প্রতিটি উপাদানের উপর কাজ করে এবং একটি নতুন array রিটার্ন করে।

`forEach()` ও প্রতিটি উপাদানের উপর কাজ করে, কিন্তু এটি কোনো নতুন array রিটার্ন করে না।

### পার্থক্য:

* `map()` → নতুন array তৈরি করে
* `forEach()` → শুধু লুপ চালায়, কিছু রিটার্ন করে না

যখন আমাদের ডেটা পরিবর্তন করে নতুন array দরকার হয়, তখন `map()` ব্যবহার করা হয়। আর শুধুমাত্র প্রতিটি উপাদানের উপর কাজ করার প্রয়োজন হলে `forEach()` ব্যবহার করা হয়।

---
3) What is the difference between `==` and `===`?

`==` কে বলা হয় loose equality। এটি শুধুমাত্র মান (value) তুলনা করে, কিন্তু টাইপ (type) চেক করে না।

`===` কে বলা হয় strict equality। এটি মান এবং টাইপ দুটোই চেক করে।

### উদাহরণ:

* `5 == "5"` → true (কারণ মান একই)
* `5 === "5"` → false (কারণ টাইপ আলাদা)

ভালো প্রোগ্রামিং প্র্যাকটিস হলো `===` ব্যবহার করা।

---
4) What is the significance of `async/await` in fetching API data?

API থেকে ডেটা আনা একটি asynchronous কাজ। অর্থাৎ ডেটা আসতে কিছু সময় লাগে।

`async/await` ব্যবহার করলে এই কাজগুলো সহজভাবে লেখা যায় এবং কোড synchronous এর মতো পরিষ্কারভাবে পড়া যায়।

এটি promise এর উপর ভিত্তি করে কাজ করে এবং error handling সহজ করে। পাশাপাশি callback hell এড়াতে সাহায্য করে।

---
5) Explain the concept of Scope in JavaScript (Global, Function, Block)

Scope মানে হলো কোনো ভ্যারিয়েবল কোথা থেকে অ্যাক্সেস করা যাবে।

### Global Scope

যে ভ্যারিয়েবল ফাংশনের বাইরে ডিক্লেয়ার করা হয়, সেটি পুরো প্রোগ্রাম জুড়ে ব্যবহার করা যায়।

### Function Scope

যে ভ্যারিয়েবল ফাংশনের ভিতরে ডিক্লেয়ার করা হয়, সেটি শুধু সেই ফাংশনের ভিতরে ব্যবহার করা যায়।

### Block Scope

যে ভ্যারিয়েবল `{}` ব্লকের ভিতরে `let` বা `const` দিয়ে ডিক্লেয়ার করা হয়, সেটি শুধুমাত্র ওই ব্লকের ভিতরে কাজ করে।

Scope প্রোগ্রামের ডেটা নিয়ন্ত্রণ ও নিরাপত্তার জন্য খুব গুরুত্বপূর্ণ।

