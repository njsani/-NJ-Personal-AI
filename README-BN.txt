NJ – Android-উপযোগী Personal AI (প্রাথমিক সংস্করণ)

এই প্রজেক্টটি PWA: Android Chrome থেকে ওয়েবসাইট খুলে Install app / Add to Home screen করা যাবে।
এটি এখনই Play Store APK নয়।

অনলাইনে চালানোর ধাপ:
1. এই ZIP Extract করে GitHub-এ একটি নতুন repository তৈরি করুন।
2. ZIP-এর ভেতরের ফাইলগুলো repository-র root-এ upload করুন।
3. Render-এ New > Web Service নির্বাচন করে GitHub repository connect করুন।
4. Build Command: npm install
5. Start Command: npm start
6. Environment Variables-এ:
   OPENAI_API_KEY = আপনার নিজের OpenAI API key
   OPENAI_MODEL = gpt-4.1-mini (প্রয়োজনে আপনার অ্যাকাউন্টে উপলভ্য মডেল)
7. Deploy করুন। Render-এর https URL Android Chrome-এ খুলুন।
8. Chrome menu > Install app (অথবা Add to Home screen) নির্বাচন করুন।

নিরাপত্তা:
- API key কখনো public GitHub repository-তে বা browser code-এ দেবেন না।
- .env ফাইল upload করবেন না।
- API ব্যবহারে OpenAI account-এর billing/usage charge হতে পারে।
- Free hosting-এ inactivity-এর পর প্রথমবার চালু হতে সময় লাগতে পারে।

সীমাবদ্ধতা:
- মাইক্রোফোন ও speech voice browser/device support-এর ওপর নির্ভরশীল।
- Male/Female voice নির্বাচন স্থানীয় ডিভাইসে উপলভ্য voice-এর ওপর নির্ভর করে।
- Always-on wake word, lock-screen listening, phone control, realtime full-duplex calling এবং Play Store APK এই prototype-এ নেই।
- কথোপকথনের ইতিহাস সার্ভারে স্থায়ীভাবে সংরক্ষণ করা হয় না।
