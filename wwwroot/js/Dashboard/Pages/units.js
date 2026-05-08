document.addEventListener("DOMContentLoaded", () => {

    const unitData = {
        "1": {
            name: "السرب 64", aircraft: "F-16", base: "قاعدة غرب القاهرة", accentClass: "f16",
            members: [
                { id: "m1", name: "أحمد محمود", rank: "ملازم أول", job: "مسؤول إداري" },
                { id: "m2", name: "محمد سامي", rank: "ملازم", job: "سكرتارية" }
            ],
            examinees: [
                { id: "e1", name: "سعيد عمار", mil: "54321", score: "85%" },
                { id: "e2", name: "كريم حسن", mil: "54322", score: "92%" }
            ]
        },
        "2": {
            name: "السرب 82", aircraft: "Rafale", base: "قاعدة طنطا", accentClass: "rafale",
            members: [
                { id: "m3", name: "طارق عبدالمجيد", rank: "مقدم", job: "ضابط عمليات" },
                { id: "m4", name: "خالد ناصر", rank: "نقيب", job: "مشرف دورات" }
            ],
            examinees: [
                { id: "e3", name: "مروان سالم", mil: "54323", score: "78%" }
            ]
        },
        "3": {
            name: "السرب 45", aircraft: "MIG-29", base: "قاعدة مرسى مطروح", accentClass: "mig",
            members: [
                { id: "m5", name: "يوسف عادل", rank: "مقدم", job: "متابعة ميدانية" },
                { id: "m6", name: "عبدالرحمن علي", rank: "ملازم أول", job: "إداري" }
            ],
            examinees: [
                { id: "e4", name: "ياسين فؤاد", mil: "54324", score: "90%" }
            ]
        }
    };

    let pinnedUnitIds = new Set();
    let dragState = null;

    const findItemUnit = (itemId, type) => {
        for (const [uid, u] of Object.entries(unitData)) {
            const list = type === "member" ? u.members : u.examinees;
            if (list.find(x => x.id === itemId)) return uid;
        }
        return null;
    };

    const removeFromUnit = (itemId, type) => {
        for (const u of Object.values(unitData)) {
            const list = type === "member" ? u.members : u.examinees;
            const idx = list.findIndex(x => x.id === itemId);
            if (idx !== -1) { list.splice(idx, 1); return; }
        }
    };

    const normalizeAr = t =>
        (t || "").trim().toLowerCase()
            .replace(/[أإآ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه");

    const searchInput = document.getElementById('unitSearch');
    const aircraftFilter = document.getElementById('aircraftFilter');
    const unitCards = document.querySelectorAll('.unit-card');

    const applyFilters = () => {
        const term = normalizeAr(searchInput.value);
        const acft = (aircraftFilter ? aircraftFilter.value : "").toLowerCase();
        unitCards.forEach(c => {
            const nm = normalizeAr(c.dataset.unitName);
            const bs = normalizeAr(c.dataset.base);
            const ac = (c.dataset.aircraft || "").toLowerCase();
            c.classList.toggle('filtered-out',
                !((nm.includes(term) || bs.includes(term) || ac.includes(term)) &&
                    (acft === "" || ac === acft)));
        });
    };

    if (searchInput) {
        searchInput.addEventListener('input', applyFilters);
        if (aircraftFilter) aircraftFilter.addEventListener('change', applyFilters);
    }

    const dataPanelOverlay = document.getElementById('unitViewOverlay');
    const workspaceContainer = document.getElementById('workspaceContainer');
    const workspaceEmptyState = document.getElementById('workspaceEmptyState');
    const clearWorkspaceBtn = document.getElementById('clearWorkspaceBtn');
    const detailSearchInput = document.getElementById('detailSearchInput');
    const currentUnitBox = document.getElementById('currentUnitBox');
    const currentUnitNameEl = document.getElementById('currentUnitName');

    if (document.getElementById('openDataPanel')) {
        document.getElementById('openDataPanel').addEventListener('click', () => {
            syncSearchItems();
            dataPanelOverlay.classList.remove('hidden-card');
        });
    }

    const closeDataPanel = () => dataPanelOverlay.classList.add('hidden-card');
    if (document.getElementById('cancelUnitDetailsBtn')) {
        document.getElementById('cancelUnitDetailsBtn').addEventListener('click', closeDataPanel);
    }
    if (dataPanelOverlay) {
        dataPanelOverlay.addEventListener('click', e => { if (e.target === dataPanelOverlay) closeDataPanel(); });
    }

    if (clearWorkspaceBtn) {
        clearWorkspaceBtn.addEventListener('click', () => {
            pinnedUnitIds.clear();
            const cols = workspaceContainer.querySelectorAll('.unit-column');
            cols.forEach(c => c.remove());
            updateWorkspaceState();
        });
    }

    function updateWorkspaceState() {
        if (!workspaceEmptyState) return;
        workspaceEmptyState.style.display = pinnedUnitIds.size === 0 ? 'flex' : 'none';
    }

    function addUnitToWorkspace(uid) {
        if (pinnedUnitIds.has(uid)) {
            const target = workspaceContainer.querySelector(`.unit-column[data-uid="${uid}"]`);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', inline: 'center' });
                target.style.boxShadow = '0 0 25px rgba(255, 59, 59, 0.4)';
                setTimeout(() => target.style.boxShadow = '', 1000);
            }
            return;
        }

        const u = unitData[uid];
        if (!u) return;

        pinnedUnitIds.add(uid);
        updateWorkspaceState();

        const col = document.createElement('div');
        col.className = 'unit-column';
        col.dataset.uid = uid;
        col.innerHTML = `
            <div class="unit-column-header">
                <div class="unit-col-info">
                    <span class="unit-col-name">${u.name}</span>
                    <span class="unit-col-ac">${u.aircraft}</span>
                </div>
                <button class="remove-col-btn">✕</button>
            </div>
            <div class="pane-content-wrapper"></div>
        `;

        const pane = buildTabPane(uid, u);
        col.querySelector('.pane-content-wrapper').appendChild(pane);

        col.querySelector('.remove-col-btn').addEventListener('click', () => {
            pinnedUnitIds.delete(uid);
            col.remove();
            updateWorkspaceState();
        });

        workspaceContainer.appendChild(col);
        col.scrollIntoView({ behavior: 'smooth', inline: 'center' });
    }

    function buildTabPane(uid, u) {
        const pane = document.createElement('div');
        pane.className = 'tab-pane';
        pane.dataset.uid = uid;
        pane.innerHTML = `
            <div class="pane-sub-nav">
                <button class="pane-sub-btn sub-active" data-target="members">
                    👤 الأعضاء (${u.members.length})
                </button>
                <button class="pane-sub-btn" data-target="examinees">
                    📝 الممتحنين (${u.examinees.length})
                </button>
            </div>

            <div class="tab-pane-block block-active" data-block="members">
                <div class="col-filter-wrapper">
                    <input type="text" class="col-table-filter" placeholder="تصفية الأعضاء..." data-target="members">
                </div>
                <div class="table-scroll-wrapper" data-zone-uid="${uid}" data-zone-type="member">
                    <table class="glass-table">
                        <thead><tr><th>الاسم</th><th>الرتبة</th><th>الوظيفة</th></tr></thead>
                        <tbody class="pane-members-body"></tbody>
                    </table>
                </div>
            </div>

            <div class="tab-pane-block" data-block="examinees">
                <div class="col-filter-wrapper">
                    <input type="text" class="col-table-filter" placeholder="تصفية الممتحنين..." data-target="examinees">
                </div>
                <div class="table-scroll-wrapper" data-zone-uid="${uid}" data-zone-type="examinee">
                    <table class="glass-table">
                        <thead><tr><th>الاسم</th><th>الرقم</th><th>الدرجة</th></tr></thead>
                        <tbody class="pane-exam-body"></tbody>
                    </table>
                </div>
            </div>`;

        const membersBody = pane.querySelector('.pane-members-body');
        const examBody = pane.querySelector('.pane-exam-body');

        u.members.forEach(m => membersBody.appendChild(buildMemberRow(m, uid)));
        u.examinees.forEach(e => examBody.appendChild(buildExamineeRow(e, uid)));

        showEmptyIfNeeded(membersBody);
        showEmptyIfNeeded(examBody);

        pane.querySelectorAll('.col-table-filter').forEach(input => {
            input.addEventListener('input', () => {
                const q = normalizeAr(input.value);
                const target = input.dataset.target;
                const tbody = target === 'members' ? membersBody : examBody;
                tbody.querySelectorAll('tr:not(.empty-tr)').forEach(row => {
                    const txt = normalizeAr(row.textContent);
                    row.style.display = txt.includes(q) ? '' : 'none';
                });
                showEmptyIfNeeded(tbody);
            });
        });

        pane.querySelectorAll('.pane-sub-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                pane.querySelectorAll('.pane-sub-btn').forEach(b => b.classList.remove('sub-active'));
                pane.querySelectorAll('.tab-pane-block').forEach(b => b.classList.remove('block-active'));
                btn.classList.add('sub-active');
                pane.querySelector(`[data-block="${btn.dataset.target}"]`).classList.add('block-active');
            });
        });

        pane.querySelectorAll('.table-scroll-wrapper').forEach(zone => setupDropZone(zone));

        return pane;
    }

    function buildMemberRow(m, uid) {
        const tr = document.createElement('tr');
        tr.draggable = true;
        tr.dataset.itemId = m.id;
        tr.dataset.type = 'member';
        tr.dataset.fromUid = uid;
        tr.dataset.name = m.name;
        tr.dataset.rank = m.rank;
        tr.dataset.job = m.job;
        tr.innerHTML = `<td>${m.name}</td><td>${m.rank}</td><td>${m.job}</td>`;
        attachRowDrag(tr);
        return tr;
    }

    function buildExamineeRow(e, uid) {
        const tr = document.createElement('tr');
        tr.draggable = true;
        tr.dataset.itemId = e.id;
        tr.dataset.type = 'examinee';
        tr.dataset.fromUid = uid;
        tr.dataset.name = e.name;
        tr.dataset.mil = e.mil;
        tr.dataset.score = e.score;
        tr.innerHTML = `<td>${e.name}</td><td>${e.mil}</td><td>${e.score}</td>`;
        attachRowDrag(tr);
        return tr;
    }

    function showEmptyIfNeeded(tbody) {
        const realRows = [...tbody.querySelectorAll('tr:not(.empty-tr)')];
        const existing = tbody.querySelector('.empty-tr');
        if (realRows.length === 0 && !existing) {
            const cols = tbody.closest('table').querySelectorAll('thead th').length;
            const etr = document.createElement('tr');
            etr.className = 'empty-tr';
            etr.innerHTML = `<td colspan="${cols}" class="empty-row">لا يوجد بيانات</td>`;
            tbody.appendChild(etr);
        } else if (realRows.length > 0 && existing) {
            existing.remove();
        }
    }

    function attachRowDrag(tr) {
        tr.addEventListener('dragstart', e => {
            if (tr.classList.contains('empty-tr')) { e.preventDefault(); return; }
            tr.classList.add('row-dragging');
            dragState = {
                source: 'row',
                itemId: tr.dataset.itemId,
                type: tr.dataset.type,
                fromUnitId: tr.dataset.fromUid,
                payload: { ...tr.dataset }
            };
            e.dataTransfer.effectAllowed = 'move';
            e.dataTransfer.setData('text/plain', tr.dataset.name);
        });
        tr.addEventListener('dragend', () => { tr.classList.remove('row-dragging'); dragState = null; });
    }

    document.querySelectorAll('#searchResultsList .result-item').forEach(item => {
        item.addEventListener('dragstart', e => {
            item.classList.add('dragging');
            dragState = {
                source: 'search',
                itemId: item.dataset.id,
                type: item.dataset.type,
                fromUnitId: item.dataset.unitId,
                payload: { ...item.dataset }
            };
            e.dataTransfer.effectAllowed = 'move';
            e.dataTransfer.setData('text/plain', item.dataset.name);
        });
        item.addEventListener('dragend', () => { item.classList.remove('dragging'); dragState = null; });

        item.addEventListener('click', () => {
            const type = item.dataset.type;
            const id = item.dataset.id;
            const uid = item.dataset.unitId;

            if (type === 'unit') {
                addUnitToWorkspace(id);
                if (currentUnitBox) currentUnitBox.classList.add('hidden-placeholder');
            } else {
                addUnitToWorkspace(uid);
                showCurrentUnit(uid);
            }
            
            document.querySelectorAll('#searchResultsList .result-item').forEach(i => i.classList.remove('result-active'));
            item.classList.add('result-active');
        });
    });

    function setupDropZone(zone) {
        const toUid = zone.dataset.zoneUid;
        const toType = zone.dataset.zoneType;

        zone.addEventListener('dragover', e => {
            if (!dragState || dragState.type !== toType) return;
            if (dragState.fromUnitId === toUid) return;
            e.preventDefault();
            zone.classList.add('drag-over');
        });

        zone.addEventListener('dragleave', e => {
            if (!zone.contains(e.relatedTarget)) zone.classList.remove('drag-over');
        });

        zone.addEventListener('drop', e => {
            e.preventDefault();
            zone.classList.remove('drag-over');
            if (!dragState || dragState.type !== toType) return;
            if (dragState.fromUnitId === toUid) return;
            transferItem(dragState.itemId, dragState.type, dragState.fromUnitId, toUid, dragState.payload);
            dragState = null;
        });
    }

    function transferItem(itemId, type, fromUid, toUid, payload) {
        removeFromUnit(itemId, type);

        const toUnit = unitData[toUid];
        if (!toUnit) return;

        if (type === 'member') {
            toUnit.members.push({ id: itemId, name: payload.name, rank: payload.rank, job: payload.job });
        } else {
            toUnit.examinees.push({ id: itemId, name: payload.name, mil: payload.mil, score: payload.score });
        }

        removeVisualRow(itemId, fromUid, type);
        addVisualRow(itemId, type, toUid, payload);
        updateSearchItemUnit(itemId, toUid);
    }

    function removeVisualRow(itemId, uid, type) {
        const col = workspaceContainer.querySelector(`.unit-column[data-uid="${uid}"]`);
        if (!col) return;
        const tbody = type === 'member'
            ? col.querySelector('.pane-members-body')
            : col.querySelector('.pane-exam-body');
        if (!tbody) return;
        const row = tbody.querySelector(`tr[data-item-id="${itemId}"]`);
        if (row) row.remove();
        showEmptyIfNeeded(tbody);
        
        const countBtn = col.querySelector(`.pane-sub-btn[data-target="${type === 'member' ? 'members' : 'examinees'}"]`);
        if (countBtn) {
            const count = type === 'member' ? unitData[uid].members.length : unitData[uid].examinees.length;
            countBtn.textContent = `${type === 'member' ? '👤 الأعضاء' : '📝 الممتحنين'} (${count})`;
        }
    }

    function addVisualRow(itemId, type, uid, payload) {
        if (!pinnedUnitIds.has(uid)) addUnitToWorkspace(uid);

        const col = workspaceContainer.querySelector(`.unit-column[data-uid="${uid}"]`);
        if (!col) return;
        const tbody = type === 'member'
            ? col.querySelector('.pane-members-body')
            : col.querySelector('.pane-exam-body');
        if (!tbody) return;

        let tr;
        if (type === 'member') {
            tr = buildMemberRow({ id: itemId, name: payload.name, rank: payload.rank, job: payload.job }, uid);
        } else {
            tr = buildExamineeRow({ id: itemId, name: payload.name, mil: payload.mil, score: payload.score }, uid);
        }
        tr.classList.add('row-added');
        tbody.appendChild(tr);
        showEmptyIfNeeded(tbody);
        setTimeout(() => tr.classList.remove('row-added'), 700);

        const countBtn = col.querySelector(`.pane-sub-btn[data-target="${type === 'member' ? 'members' : 'examinees'}"]`);
        if (countBtn) {
            const count = type === 'member' ? unitData[uid].members.length : unitData[uid].examinees.length;
            countBtn.textContent = `${type === 'member' ? '👤 الأعضاء' : '📝 الممتحنين'} (${count})`;
        }
    }

    function updateSearchItemUnit(itemId, newUid) {
        const item = document.querySelector(`#searchResultsList .result-item[data-id="${itemId}"]`);
        if (item) {
            item.dataset.unitId = newUid;
            if (item.classList.contains('result-active')) showCurrentUnit(newUid);
        }
    }

    function showCurrentUnit(uid) {
        if (!currentUnitBox || !currentUnitNameEl) return;
        const u = unitData[uid];
        if (u) {
            currentUnitNameEl.textContent = `${u.name} (${u.aircraft})`;
            currentUnitBox.classList.remove('hidden-placeholder');
        } else {
            currentUnitBox.classList.add('hidden-placeholder');
        }
    }

    // Independent Searches for Sidebar Groups
    const unitSInput = document.getElementById('unitSearchInput');
    const memberSInput = document.getElementById('memberSearchInput');
    const examSInput = document.getElementById('examSearchInput');

    const setupIndependentSearch = (input, groupSelector) => {
        if (!input) return;
        input.addEventListener('input', () => {
            const q = normalizeAr(input.value);
            const group = document.querySelector(groupSelector);
            if (!group) return;
            group.querySelectorAll('.result-item').forEach(item => {
                const n = normalizeAr(item.dataset.name);
                item.classList.toggle('hidden-result', q !== '' && !n.includes(q));
            });
        });
    };

    setupIndependentSearch(unitSInput, '#groupUnits');
    setupIndependentSearch(memberSInput, '#groupMembers');
    setupIndependentSearch(examSInput, '#groupExams');

    function syncSearchItems() {
        document.querySelectorAll('#searchResultsList .result-item').forEach(item => {
            if (item.dataset.type === 'unit') return;
            const uid = findItemUnit(item.dataset.id, item.dataset.type);
            if (uid) item.dataset.unitId = uid;
        });
        document.querySelectorAll('#searchResultsList .result-item').forEach(i =>
            i.classList.remove('result-active'));
        if (currentUnitBox) currentUnitBox.classList.add('hidden-placeholder');
    }

    // View Only Overlay logic
    const viewOnlyOverlay = document.getElementById('unitViewOnlyOverlay');
    const viewCardSubNav = document.getElementById('viewCardSubNav');
    if (viewOnlyOverlay) {
        if (viewCardSubNav) {
            viewCardSubNav.querySelectorAll('.pane-sub-btn').forEach(btn => {
                btn.addEventListener('click', () => {
                    viewCardSubNav.querySelectorAll('.pane-sub-btn').forEach(b => b.classList.remove('sub-active'));
                    viewOnlyOverlay.querySelectorAll('.tab-pane-block').forEach(b => b.classList.remove('block-active'));
                    btn.classList.add('sub-active');
                    const target = btn.dataset.target;
                    let blockId = "";
                    if (target === "viewMembers") blockId = "viewMembersBlock";
                    else if (target === "viewExaminees") blockId = "viewExamineesBlock";
                    else if (target === "viewBand") blockId = "viewBandBlock";
                    if (blockId) {
                        viewOnlyOverlay.querySelector(`#${blockId}`).classList.add('block-active');
                    }
                });
            });
        }
        document.querySelectorAll('.unit-view-btn').forEach(btn => {
            btn.addEventListener('click', e => {
                e.stopPropagation();
                const card = e.target.closest('.unit-card');
                const uid = card.dataset.unitId;
                const u = unitData[uid];
                if (!u) return;

                document.getElementById('viewUnitTitle').textContent = `بيانات الوحدة — ${u.name}`;
                document.getElementById('viewUnitName').textContent = u.name;
                document.getElementById('viewUnitAircraft').textContent = u.aircraft;
                document.getElementById('viewUnitBase').textContent = u.base;
                document.getElementById('viewBandName').textContent = u.name;

                const usersBody = document.getElementById('viewUnitUsersBody');
                const examBody = document.getElementById('viewUnitExamBody');

                usersBody.innerHTML = u.members.length
                    ? u.members.map(m => `<tr><td>${m.name}</td><td>${m.rank}</td><td>${m.job}</td></tr>`).join('')
                    : '<tr><td colspan="3" class="empty-row">لا يوجد أعضاء</td></tr>';

                examBody.innerHTML = u.examinees.length
                    ? u.examinees.map(e => `<tr><td>${e.name}</td><td>${e.mil}</td><td>${e.score}</td></tr>`).join('')
                    : '<tr><td colspan="3" class="empty-row">لا يوجد ممتحنين</td></tr>';

                if (viewCardSubNav) {
                    const firstBtn = viewCardSubNav.querySelector('[data-target="viewMembers"]');
                    if (firstBtn) firstBtn.click();
                }
                viewOnlyOverlay.classList.remove('hidden-card');
            });
        });
        const closeViewOnly = () => viewOnlyOverlay.classList.add('hidden-card');
        if (document.getElementById('cancelViewOnlyBtn')) {
            document.getElementById('cancelViewOnlyBtn').addEventListener('click', closeViewOnly);
        }
        viewOnlyOverlay.addEventListener('click', e => { if (e.target === viewOnlyOverlay) closeViewOnly(); });
    }

    // Add/Edit common buttons animations
    const addOverlay = document.getElementById('unitAddOverlay');
    const openAddBtn = document.getElementById('openAddUnit');
    if (openAddBtn && addOverlay) {
        openAddBtn.addEventListener('click', () => addOverlay.classList.remove('hidden-card'));
        const closeAdd = () => addOverlay.classList.add('hidden-card');
        if (document.getElementById('cancelAddUnitBtn')) document.getElementById('cancelAddUnitBtn').addEventListener('click', closeAdd);
        addOverlay.addEventListener('click', e => { if (e.target === addOverlay) closeAdd(); });
    }

    const editOverlay = document.getElementById('unitEditOverlay');
    if (editOverlay) {
        document.querySelectorAll('.unit-edit-btn').forEach(btn => {
            btn.addEventListener('click', e => {
                e.stopPropagation();
                const card = e.target.closest('.unit-card');
                if (document.getElementById('editUnitId')) document.getElementById('editUnitId').value = card.dataset.unitId;
                if (document.getElementById('editUnitName')) document.getElementById('editUnitName').value = card.dataset.unitName;
                editOverlay.classList.remove('hidden-card');
            });
        });
        const closeEdit = () => editOverlay.classList.add('hidden-card');
        if (document.getElementById('cancelEditUnitBtn')) document.getElementById('cancelEditUnitBtn').addEventListener('click', closeEdit);
        editOverlay.addEventListener('click', e => { if (e.target === editOverlay) closeEdit(); });
    }

});
