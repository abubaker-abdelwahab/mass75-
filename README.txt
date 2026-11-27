Mass 75 – نسخة مهيأة لـ PWABuilder

مهم جداً:
PWABuilder Android ينتج Trusted Web Activity (TWA) مرتبطة بعنوان ويب عام يعمل عبر HTTPS. لذلك لا يمكن إنتاج تطبيق PWABuilder يعمل من ملفات محلية فقط دون استضافة. حتى بعد التثبيت، التطبيق يفتح موقعك؛ وقد يعمل بعض المحتوى دون اتصال بعد أول زيارة إذا نجح التخزين المؤقت، لكن لا تضمن النسخة الحالية كل الوظائف دون اتصال.

الملفات:
- index.html: واجهة التطبيق
- manifest.webmanifest: تعريف PWA وأيقونات Android
- sw.js: تخزين مؤقت أساسي
- icon-192.png و icon-512.png و icon-maskable-512.png: أيقونات

أبسط استضافة مجانية: GitHub Pages
1) أنشئ حساباً في https://github.com
2) أنشئ مستودعاً عاماً جديداً اسمه mass75
3) ارفع جميع ملفات هذا المجلد إلى جذر المستودع (وليس ملف ZIP نفسه).
4) من Settings > Pages اختر Deploy from a branch ثم main و /(root) ثم Save.
5) انتظر نشر الرابط HTTPS الذي يعرضه GitHub Pages، مثل https://USERNAME.github.io/mass75/
6) افتح الرابط في Chrome وتأكد من ظهور التطبيق.
7) أدخل الرابط في https://www.pwabuilder.com
8) اختر Package for stores > Android > Generate Package.
9) للاستخدام الشخصي اختر Other Android إن ظهر، أو الخيار الذي يوفر APK للتثبيت المباشر.
10) أنشئ مفتاح توقيع جديداً واحتفظ بملف keystore وكلمات المرور بأمان، ثم نزّل ZIP الناتج وخذ ملف APK.

ملاحظة:
لا تحتاج إلى حساب Google Play Developer إذا كان هدفك تثبيت APK يدوياً على هاتفك فقط. لا ترفع ملف keystore أو كلمات المرور علناً.

إذا كان شرطك ألا تستخدم أي استضافة إطلاقاً، فالحل الصحيح هو بناء APK محلي باستخدام Android Studio WebView مع وضع ملفات HTML داخل التطبيق؛ وهذا ليس PWABuilder.
