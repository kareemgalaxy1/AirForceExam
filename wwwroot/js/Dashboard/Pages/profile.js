document.addEventListener('DOMContentLoaded', function() {
    const avatarUpload = document.getElementById('avatarUpload');
    const profileAvatar = document.getElementById('profileAvatar');
    const passwordForm = document.getElementById('passwordForm');
    const editProfileBtn = document.getElementById('editProfileBtn');
    if (avatarUpload) {
        avatarUpload.addEventListener('change', function(e) {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = function(e) {
                    profileAvatar.src = e.target.result;
                    const navAvatar = document.getElementById('navProfileAvatar');
                    if (navAvatar) {
                        navAvatar.src = e.target.result;
                    }
                }
                reader.readAsDataURL(file);
                console.log('Uploading avatar:', file.name);
            }
        });
    }
    if (passwordForm) {
        passwordForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const currentPass = document.getElementById('currentPassword').value;
            const newPass = document.getElementById('newPassword').value;
            const confirmPass = document.getElementById('confirmPassword').value;

            if (!currentPass || !newPass || !confirmPass) {
                alert('يرجى ملء جميع حقول كلمة المرور');
                return;
            }

            if (newPass !== confirmPass) {
                alert('كلمة المرور الجديدة وتأكيدها غير متطابقين');
                return;
            }
            console.log('Changing password...');
            alert('تم تغيير كلمة المرور بنجاح');
            passwordForm.reset();
        });
    }
    if (editProfileBtn) {
        editProfileBtn.addEventListener('click', function() {
            alert('سيتم فتح نافذة تعديل البيانات قريباً');
        });
    }
});
