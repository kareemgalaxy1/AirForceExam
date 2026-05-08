function openOverlay(id) {
    document.getElementById(id)?.classList.remove('hidden-card');
}

function closeOverlay(id) {
    document.getElementById(id)?.classList.add('hidden-card');
}

document.querySelectorAll('.glass-overlay, .confirm-overlay').forEach(overlay => {
    overlay.addEventListener('click', function (e) {
        if (e.target === this) {
            this.classList.add('hidden-card');
        }
    });
});

const openAddQuestionsBtn = document.getElementById('openAddQuestions');
const cancelAddQuestionsBtn = document.getElementById('cancelAddQuestionsBtn');
const addQuestionsForm = document.getElementById('addQuestionsForm');
const addQuestionsOverlay = document.getElementById('addQuestionsOverlay');

openAddQuestionsBtn?.addEventListener('click', () => {
    openOverlay('addQuestionsOverlay');
});

cancelAddQuestionsBtn?.addEventListener('click', () => closeOverlay('addQuestionsOverlay'));

const addQuestionsFile = document.getElementById('addQuestionsFile');
if (addQuestionsFile) {
    addQuestionsFile.addEventListener('change', function () {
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

addQuestionsForm?.addEventListener('submit', function (e) {
    e.preventDefault();
    closeOverlay('addQuestionsOverlay');
    this.reset();
    const fileLabel = document.querySelector('#addQuestionsOverlay .file-label span');
    if (fileLabel) fileLabel.textContent = 'اختر ملف...';
    document.querySelector('#addQuestionsOverlay .file-label')?.classList.remove('has-file');
    const container = document.getElementById('questionsContainer');
    if (container) {
        container.innerHTML = `
            <div class="empty-zone-state" id="emptyQuestionsState">
                <div class="state-icon">📝</div>
                <p>لا يوجد أسئلة مضافة بعد</p>
                <span>اختر نوع السؤال من الأعلى للبدء</span>
            </div>
        `;
    }
});

const questionsContainer = document.getElementById('questionsContainer');
const emptyState = document.getElementById('emptyQuestionsState');
const addTFBtn = document.getElementById('addTFQuestion');
const addEssayBtn = document.getElementById('addEssayQuestion');
const addMCQBtn = document.getElementById('addMCQQuestion');

let questionCount = 0;

function createQuestionBase(type, typeLabel) {
    questionCount++;
    if (emptyState) emptyState.style.display = 'none';

    const qId = `q_${questionCount}`;
    const questionHtml = `
        <div class="question-item-editor" id="${qId}" data-type="${type}">
            <div class="q-editor-header">
                <span class="q-badge">${typeLabel}</span>
                <div class="q-actions">
                    <button type="button" class="btn-add-q" title="تأكيد / إضافة">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14m-7-7v14"/></svg>
                    </button>
                    <button type="button" class="btn-delete-q" onclick="deleteQuestion('${qId}')" title="حذف السؤال">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>
                    </button>
                </div>
            </div>
            <div class="form-group">
                <label>نص السؤال</label>
                <input type="text" class="nav-input" placeholder="أدخل نص السؤال هنا..." required>
            </div>
            <div class="q-content" id="content_${qId}"></div>
            <div class="q-footer-actions" style="margin-top: 20px; display: flex; justify-content: flex-end;">
                ${type === 'mcq' ? `
                    <button type="button" class="btn btn-add-option" onclick="addMCQOption('${qId}')">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                        إضافة خيار جديد
                    </button>` : ''}
            </div>
        </div>
    `;

    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = questionHtml;
    questionsContainer.appendChild(tempDiv.firstElementChild);
    return qId;
}

window.deleteQuestion = function(id) {
    const el = document.getElementById(id);
    if (el) {
        el.style.transform = 'scale(0.9)';
        el.style.opacity = '0';
        setTimeout(() => {
            el.remove();
            if (questionsContainer.children.length === 1 && questionsContainer.firstElementChild.id === 'emptyQuestionsState') {
            } else if (questionsContainer.querySelectorAll('.question-item-editor').length === 0) {
                if (emptyState) emptyState.style.display = 'block';
            }
        }, 300);
    }
}

function addTFQuestion() {
    const qId = createQuestionBase('tf', 'صح / خطأ');
    const content = document.getElementById(`content_${qId}`);
    content.innerHTML = `
        <div class="tf-options" style="display: flex; gap: 20px; margin-top: 10px;">
            <label style="display: flex; align-items: center; gap: 8px; cursor: pointer;">
                <input type="radio" name="correct_${qId}" value="true" checked> صح
            </label>
            <label style="display: flex; align-items: center; gap: 8px; cursor: pointer;">
                <input type="radio" name="correct_${qId}" value="false"> خطأ
            </label>
        </div>
    `;
}

function addEssayQuestion() {
    const qId = createQuestionBase('essay', 'سؤال مقالي');
    const content = document.getElementById(`content_${qId}`);
    content.innerHTML = `
        <div class="essay-answer" style="margin-top: 10px;">
            <textarea class="nav-input" style="border-radius: 12px; height: 80px; resize: none;" placeholder="مساحة للإجابة المقالية (اختياري)..."></textarea>
        </div>
    `;
}

function addMCQQuestion() {
    const qId = createQuestionBase('mcq', 'اختيار من متعدد');
    const content = document.getElementById(`content_${qId}`);
    content.innerHTML = `
        <div class="mcq-options-container" id="mcq_options_${qId}" style="display: flex; flex-direction: column; gap: 10px; margin-top: 10px;">
            <!-- Options will be added here -->
        </div>
    `;
    addMCQOption(qId);
    addMCQOption(qId);
}

window.addMCQOption = function(qId) {
    const container = document.getElementById(`mcq_options_${qId}`);
    if (!container) return;

    const optionId = Date.now() + Math.random();
    const optionHtml = `
        <div class="mcq-option-item" style="display: flex; align-items: center; gap: 10px;">
            <input type="radio" name="correct_${qId}" title="حدد الإجابة الصحيحة">
            <input type="text" class="nav-input" style="padding: 6px 12px; border-radius: 10px; font-size: 0.9rem;" placeholder="الخيار..." required>
            <button type="button" class="btn-delete-q" style="width: 28px; height: 28px;" onclick="this.parentElement.remove()" title="حذف الخيار">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>
            </button>
        </div>
    `;
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = optionHtml;
    container.appendChild(tempDiv.firstElementChild);
}

addTFBtn?.addEventListener('click', addTFQuestion);
addEssayBtn?.addEventListener('click', addEssayQuestion);
addMCQBtn?.addEventListener('click', addMCQQuestion);

// Aircraft Filter Logic
const aircraftQbFilter = document.getElementById('aircraftQbFilter');
if (aircraftQbFilter) {
    aircraftQbFilter.addEventListener('change', function() {
        const selectedAircraft = this.value;
        const banks = document.querySelectorAll('#questionBanksList .question-item');
        
        banks.forEach(bank => {
            const bankAircraft = bank.getAttribute('data-aircraft');
            if (!selectedAircraft || bankAircraft === selectedAircraft) {
                bank.style.display = 'flex'; // Restore full-width row display
            } else {
                bank.style.display = 'none';
            }
        });
    });
}
