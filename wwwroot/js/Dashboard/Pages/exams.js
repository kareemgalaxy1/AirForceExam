// =============================================
//  EXAMS PAGE - JS
// =============================================

// ---- Overlay helpers ----
function openOverlay(id) {
    document.getElementById(id)?.classList.remove('hidden-card');
}

function closeOverlay(id) {
    document.getElementById(id)?.classList.add('hidden-card');
}

// Close overlay when clicking backdrop
document.querySelectorAll('.glass-overlay, .confirm-overlay').forEach(overlay => {
    overlay.addEventListener('click', function (e) {
        if (e.target === this) {
            this.classList.add('hidden-card');
        }
    });
});

// =============================================
//  ADD EXAM
// =============================================
const openAddExamBtn = document.getElementById('openAddExam');
const cancelAddExamBtn = document.getElementById('cancelAddExamBtn');
const examAddForm = document.getElementById('examAddForm');
const examAddOverlay = document.getElementById('examAddOverlay');

openAddExamBtn?.addEventListener('click', () => {
    openOverlay('examAddOverlay');
});

cancelAddExamBtn?.addEventListener('click', () => closeOverlay('examAddOverlay'));

// File label update
const addExamFile = document.getElementById('addExamFile');
if (addExamFile) {
    addExamFile.addEventListener('change', function () {
        const label = this.nextElementSibling.querySelector('span');
        if (this.files.length > 0) {
            label.textContent = this.files[0].name;
            this.nextElementSibling.classList.add('has-file');
        } else {
            label.textContent = 'اختر ملف...';
            this.nextElementSibling.classList.remove('has-file');
        }
    });
}

examAddForm?.addEventListener('submit', function (e) {
    e.preventDefault();
    // TODO: submit data to server
    closeOverlay('examAddOverlay');
    this.reset();
});

// =============================================
//  TAKE EXAM (Password Modal)
// =============================================
const takeExamBtn = document.querySelectorAll('.take-exam-btn');
takeExamBtn.forEach(button => {
    button?.addEventListener('click', function() {
        const card = this.closest('.exam-card');
        const examId = card?.dataset.examId || '1';
        // Store the exam ID if needed for the submit action
        const passwordForm = document.getElementById('passwordExamForm');
        if (passwordForm) passwordForm.dataset.examId = examId;
        openOverlay('passwordExam');
    });
});

// =============================================
//  EDIT EXAM
// =============================================
const cancelEditExamBtn = document.getElementById('cancelEditExamBtn');
const examEditForm = document.getElementById('examEditForm');

cancelEditExamBtn?.addEventListener('click', () => closeOverlay('examEditOverlay'));

document.querySelectorAll('.edit-exam-btn').forEach(btn => {
    btn.addEventListener('click', function () {
        const card = this.closest('.exam-card');
        const examName = card.querySelector('.exam-name')?.textContent ?? '';
        const unit = card.dataset.unit ?? '';
        const team = card.dataset.team ?? '';

        // Populate form
        const nameInput = document.getElementById('editExamName');
        const unitSelect = document.getElementById('editExamUnit');
        const teamSelect = document.getElementById('editExamTeam');
        if (nameInput) nameInput.value = examName;
        if (unitSelect) unitSelect.value = unit;
        if (teamSelect) teamSelect.value = team;

        openOverlay('examEditOverlay');
    });
});

const editExamFile = document.getElementById('editExamFile');
if (editExamFile) {
    editExamFile.addEventListener('change', function () {
        const label = this.nextElementSibling.querySelector('span');
        if (this.files.length > 0) {
            label.textContent = this.files[0].name;
            this.nextElementSibling.classList.add('has-file');
        } else {
            label.textContent = 'اختر ملف جديد...';
            this.nextElementSibling.classList.remove('has-file');
        }
    });
}

examEditForm?.addEventListener('submit', function (e) {
    e.preventDefault();
    // TODO: save edits to server
    closeOverlay('examEditOverlay');
});

// =============================================
//  EXAM SETTINGS
// =============================================
const openExamSettingsBtn = document.getElementById('openExamSettings');
const closeSettingsBtn = document.getElementById('closeSettingsBtn');
const saveSettingsBtn = document.getElementById('saveSettingsBtn');

openExamSettingsBtn?.addEventListener('click', () => openOverlay('examSettingsOverlay'));
closeSettingsBtn?.addEventListener('click', () => closeOverlay('examSettingsOverlay'));

saveSettingsBtn?.addEventListener('click', function() {
    // TODO: save settings logic
    closeOverlay('examSettingsOverlay');
});

// =============================================
//  VIEW EXAMINEES
// =============================================
const closeExamineesBtn = document.getElementById('closeExamineesBtn');
closeExamineesBtn?.addEventListener('click', () => closeOverlay('examineesViewOverlay'));

document.querySelectorAll('.view-examinees-btn').forEach(btn => {
    btn.addEventListener('click', function () {
        const card = this.closest('.exam-card');
        const examName = card.querySelector('.exam-name')?.textContent ?? '';
        const titleEl = document.getElementById('examineesExamName');
        if (titleEl) titleEl.textContent = examName;
        openOverlay('examineesViewOverlay');
    });
});

// =============================================
//  DELETE EXAM
// =============================================

// Inject confirm dialog if not present
(function injectConfirmDialog() {
    if (document.getElementById('examDeleteConfirm')) return;
    const html = `
    <div id="examDeleteConfirm" class="confirm-overlay hidden-card" dir="rtl">
        <div class="confirm-card">
            <div class="confirm-icon">🗑️</div>
            <h4>حذف الامتحان</h4>
            <p>هل أنت متأكد من حذف امتحان <span id="deleteExamNameDisplay"></span>؟<br>لا يمكن التراجع عن هذا الإجراء.</p>
            <div class="confirm-actions">
                <button class="btn btn-cancel" id="cancelDeleteExamBtn">إلغاء</button>
                <button class="btn btn-danger" id="confirmDeleteExamBtn">حذف</button>
            </div>
        </div>
    </div>`;
    document.body.insertAdjacentHTML('beforeend', html);
})();

let cardToDelete = null;

document.querySelectorAll('.delete-exam-btn').forEach(btn => {
    btn.addEventListener('click', function () {
        cardToDelete = this.closest('.exam-card');
        const examName = cardToDelete.querySelector('.exam-name')?.textContent ?? 'هذا الامتحان';
        const displayEl = document.getElementById('deleteExamNameDisplay');
        if (displayEl) displayEl.textContent = `"${examName}"`;
        openOverlay('examDeleteConfirm');
    });
});

document.addEventListener('click', function (e) {
    if (e.target.id === 'cancelDeleteExamBtn') {
        closeOverlay('examDeleteConfirm');
        cardToDelete = null;
    }

    if (e.target.id === 'confirmDeleteExamBtn') {
        if (cardToDelete) {
            cardToDelete.style.transition = 'all 0.4s ease';
            cardToDelete.style.opacity = '0';
            cardToDelete.style.transform = 'scale(0.85)';
            setTimeout(() => {
                cardToDelete?.remove();
                cardToDelete = null;
            }, 400);
        }
        closeOverlay('examDeleteConfirm');
    }

    // Close confirm on backdrop click
    if (e.target.id === 'examDeleteConfirm') {
        closeOverlay('examDeleteConfirm');
        cardToDelete = null;
    }
});

// =============================================
//  PASSWORD EXAM MODAL
// =============================================
const passwordExamForm = document.getElementById('passwordExamForm');
const cancelPasswordBtn = document.getElementById('cancelPasswordBtn');

cancelPasswordBtn?.addEventListener('click', () => closeOverlay('passwordExam'));

passwordExamForm?.addEventListener('submit', function(e) {
    e.preventDefault();
    const examId = this.dataset.examId;
    // In a real app, you would verify militaryId and password here
    // For now, we'll just redirect to the TakeExam page
    window.location.href = `/Dashboard/TakeExam?id=${examId}`;
});

// =============================================
//  FILTERS
// =============================================
const unitFilter = document.getElementById('unitFilter');
const teamFilter = document.getElementById('teamFilter');

function applyFilters() {
    const unitVal = unitFilter?.value ?? '';
    const teamVal = teamFilter?.value ?? '';

    document.querySelectorAll('.exam-card').forEach(card => {
        const unitMatch = !unitVal || card.dataset.unit === unitVal;
        const teamMatch = !teamVal || card.dataset.team === teamVal;
        card.style.display = (unitMatch && teamMatch) ? '' : 'none';
    });
}

unitFilter?.addEventListener('change', applyFilters);
teamFilter?.addEventListener('change', applyFilters);
