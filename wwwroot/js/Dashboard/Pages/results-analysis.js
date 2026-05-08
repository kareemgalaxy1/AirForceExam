function openResultDetails(resultId) {
    const overlay = document.getElementById('detailsOverlay');
    overlay.classList.remove('hidden-card');
    
    const flowContainer = document.getElementById('incorrectQuestionsFlow');
    flowContainer.innerHTML = ''; // Clear previous content

    // Mock data based on resultId
    let data = {
        passed: 18,
        failed: 2,
        score: "80%",
        incorrectQuestions: [
            {
                id: 5,
                text: "ما هي سرعة الصوت القصوى لطائرة F-16 عند مستوى سطح البحر؟",
                options: [
                    { label: "أ", text: "Mach 1.2", correct: true, selected: false },
                    { label: "ب", text: "Mach 1.5", correct: false, selected: true },
                    { label: "ج", text: "Mach 2.0", correct: false, selected: false },
                    { label: "د", text: "Mach 0.9", correct: false, selected: false }
                ]
            },
            {
                id: 8,
                text: "كيفية التعامل مع فقدان الاتصال في منطقة معادية؟",
                options: [
                    { label: "أ", text: "اتباع بروتوكول الصمت اللاسلكي والعودة للمسار البديل", correct: true, selected: false },
                    { label: "ب", text: "محاولة إعادة تشغيل الراديو باستمرار", correct: false, selected: true },
                    { label: "ج", text: "البقاء في المنطقة وانتظار الإنقاذ", correct: false, selected: false },
                    { label: "د", text: "إطلاق مشاعل استغاثة فورية", correct: false, selected: false }
                ]
            }
        ]
    };

    if (resultId === 2) {
        data = {
            passed: 9,
            failed: 11,
            score: "45%",
            incorrectQuestions: [
                {
                    id: 1,
                    text: "ما هو الارتفاع الأقصى لطائرة Rafale؟",
                    options: [
                        { label: "أ", text: "50,000 قدم", correct: true, selected: false },
                        { label: "ب", text: "30,000 قدم", correct: false, selected: true },
                        { label: "ج", text: "70,000 قدم", correct: false, selected: false },
                        { label: "د", text: "40,000 قدم", correct: false, selected: false }
                    ]
                }
                // ... more questions could be added here
            ]
        };
    }

    // Update summary
    document.getElementById('passedQuestions').innerText = data.passed;
    document.getElementById('failedQuestions').innerText = data.failed;
    document.getElementById('totalScore').innerText = data.score;

    // Inject incorrect questions
    data.incorrectQuestions.forEach(q => {
        const qCard = document.createElement('div');
        qCard.className = 'question-card glass-panel';
        
        let optionsHtml = '';
        q.options.forEach(opt => {
            let stateClass = '';
            if (opt.selected && !opt.correct) stateClass = 'option-incorrect';
            if (opt.correct) stateClass = 'option-correct';
            
            optionsHtml += `
                <div class="option-content ${stateClass}">
                    <span class="option-bullet">${opt.label}</span>
                    <span class="option-val">${opt.text}</span>
                </div>
            `;
        });

        qCard.innerHTML = `
            <div class="q-header">
                <span class="q-label">سؤال ${q.id}</span>
                <span class="q-score" style="color: #ff4757;">خاطئ</span>
            </div>
            <div class="q-body">
                <p class="q-text">${q.text}</p>
                <div class="options-list">
                    ${optionsHtml}
                </div>
            </div>
        `;
        flowContainer.appendChild(qCard);
    });
}

function closeDetails() {
    const overlay = document.getElementById('detailsOverlay');
    overlay.classList.add('hidden-card');
}

// Close modal when clicking outside the glass card
document.querySelectorAll('.glass-overlay').forEach(overlay => {
    overlay.addEventListener('click', function(e) {
        if (e.target === this) {
            this.classList.add('hidden-card');
        }
    });
});

// General Analysis Event Listeners
document.getElementById('openGeneralAnalysis')?.addEventListener('click', () => {
    document.getElementById('generalAnalysisOverlay').classList.remove('hidden-card');
});

document.getElementById('closeGeneralAnalysisBtn')?.addEventListener('click', () => {
    document.getElementById('generalAnalysisOverlay').classList.add('hidden-card');
});

// =============================================
//  FILTERING & SORTING LOGIC
// =============================================
const searchFilter = document.getElementById('searchFilter');
const rankingFilter = document.getElementById('rankingFilter');
const statusFilter = document.getElementById('statusFilter');
const unitFilter = document.getElementById('unitFilter'); // Note: Unit and Group aren't explicitly in the table columns, so they're dummy for now
const groupFilter = document.getElementById('groupFilter');
const examFilter = document.getElementById('examFilter');
const aircraftFilter = document.getElementById('aircraftFilter');

const tableBody = document.querySelector('.operations-table tbody');

function applyFilters() {
    if (!tableBody) return;
    
    const searchTerm = (searchFilter?.value || '').toLowerCase();
    const statusVal = statusFilter?.value || '';
    const examVal = examFilter?.options[examFilter.selectedIndex]?.text || '';
    const aircraftVal = aircraftFilter?.options[aircraftFilter.selectedIndex]?.text || '';
    const sortVal = rankingFilter?.value || '';

    let rows = Array.from(tableBody.querySelectorAll('tr'));

    rows.forEach(row => {
        const studentName = row.cells[0].textContent.toLowerCase();
        const examName = row.cells[1].textContent;
        const statusHtml = row.cells[2].innerHTML;
        const aircraftType = row.cells[3].textContent;

        // Search Filter
        const matchSearch = !searchTerm || studentName.includes(searchTerm);

        // Status Filter
        let matchStatus = true;
        if (statusVal === 'pass') matchStatus = statusHtml.includes('status-pass');
        else if (statusVal === 'fail') matchStatus = statusHtml.includes('status-fail');

        // Exam Filter (Check if selected text is in the row's exam name, ignore 'كل الامتحانات')
        let matchExam = true;
        if (examFilter && examFilter.value !== '') {
            matchExam = examName.includes(examVal);
        }

        // Aircraft Filter
        let matchAircraft = true;
        if (aircraftFilter && aircraftFilter.value !== '') {
            matchAircraft = aircraftType.includes(aircraftVal) || aircraftVal.includes(aircraftType);
        }

        if (matchSearch && matchStatus && matchExam && matchAircraft) {
            row.style.display = '';
        } else {
            row.style.display = 'none';
        }
    });

    // Sorting Logic
    if (sortVal) {
        // We only sort visible rows or all rows? Best to sort all rows, then append.
        rows.sort((a, b) => {
            // Get percentage from cell index 4
            const getScore = (tr) => {
                const text = tr.cells[4].textContent.trim().replace('%', '');
                return parseFloat(text) || 0;
            };

            const scoreA = getScore(a);
            const scoreB = getScore(b);

            if (sortVal === 'highest') {
                return scoreB - scoreA;
            } else if (sortVal === 'lowest') {
                return scoreA - scoreB;
            } else {
                return 0; // newest - assumes original order if we don't have dates
            }
        });

        // Re-append to DOM in sorted order
        rows.forEach(row => tableBody.appendChild(row));
    }
}

// Add event listeners to all filter inputs
[searchFilter, rankingFilter, statusFilter, unitFilter, groupFilter, examFilter, aircraftFilter].forEach(el => {
    if (el) {
        el.addEventListener('input', applyFilters);
        el.addEventListener('change', applyFilters);
    }
});

