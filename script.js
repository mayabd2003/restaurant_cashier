// 1. تحديد كلمة المرور المطلوبة
const correctPassword = "maya abdo";

// 2. إظهار نافذة منبثقة تطلب كلمة المرور فور فتح الصفحة
let userPassword = prompt("يرجى إدخال كلمة المرور للدخول إلى النظام:");

// 3. التحقق من صحة كلمة المرور
if (userPassword === correctPassword) {
    alert("تم الدخول بنجاح! أهلاً بك.");
} else {
    alert("كلمة المرور غير صحيحة! لن تتمكن من رؤية المحتوى.");
    // إعادة توجيه الزائر لصفحة ثانية أو إغلاق الصفحة
    document.body.innerHTML = "<h1 style='color:red; text-align:center; margin-top:50px;'>عذراً، لا تملك صلاحية الدخول!</h1>";
}