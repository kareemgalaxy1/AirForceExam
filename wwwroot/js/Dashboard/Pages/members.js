document.addEventListener("DOMContentLoaded", () => {
    const memberButtons = document.querySelectorAll('.member-btn');
    const overlay = document.getElementById('memberEditOverlay');
    const cancelBtn = document.getElementById('cancelEditBtn');
    const form = document.getElementById('memberEditForm');
    const searchInput = document.getElementById('memberSearch');
    const alphaFilter = document.getElementById('alphaFilter');
    const unitFilter = document.getElementById('unitFilter');
    const editMemberId = document.getElementById('editMemberId');
    const editMemberName = document.getElementById('editMemberName');
    const editMemberMilNum = document.getElementById('editMemberMilNum');
    const editMemberPassword = document.getElementById('editMemberPassword');
    const editMemberUnit = document.getElementById('editMemberUnit');
    const editMemberCmdr = document.getElementById('editMemberCmdr');
    const editMemberJob = document.getElementById('editMemberJob');
    const editMemberRank = document.getElementById('editMemberRank');
    const editMemberStatus = document.getElementById('editMemberStatus');

    const normalizeArabic = (text) => {
        return (text || "")
            .trim()
            .toLowerCase()
            .replace(/[أإآ]/g, "ا")
            .replace(/ى/g, "ي")
            .replace(/ة/g, "ه");
    };

    const getFirstLetter = (text) => {
        const clean = (text || "").trim();
        return clean.length ? normalizeArabic(clean[0]) : "";
    };

    const applyFilters = () => {
        const searchTerm = normalizeArabic(searchInput.value);
        const selectedLetter = normalizeArabic(alphaFilter.value);
        const selectedUnit = unitFilter.value;

        memberButtons.forEach(btn => {
            const name = normalizeArabic(btn.getAttribute('data-member-name'));
            const mil = normalizeArabic(btn.getAttribute('data-member-mil'));
            const unit = btn.getAttribute('data-member-unit') || "";

            const matchesSearch =
                name.includes(searchTerm) ||
                mil.includes(searchTerm);

            const firstLetter = getFirstLetter(btn.getAttribute('data-member-name'));
            const matchesLetter =
                selectedLetter === "" || firstLetter === selectedLetter;

            const matchesUnit =
                selectedUnit === "" || unit === selectedUnit;

            if (matchesSearch && matchesLetter && matchesUnit) {
                btn.classList.remove('filtered-out');
            } else {
                btn.classList.add('filtered-out');
            }
        });
    };

    searchInput.addEventListener('input', applyFilters);
    alphaFilter.addEventListener('change', applyFilters);
    unitFilter.addEventListener('change', applyFilters);

    memberButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            editMemberId.value = btn.getAttribute('data-member-id');
            editMemberName.value = btn.getAttribute('data-member-name');
            editMemberMilNum.value = btn.getAttribute('data-member-mil');
            editMemberPassword.value = btn.getAttribute('data-member-pass');
            editMemberUnit.value = btn.getAttribute('data-member-unit');
            editMemberCmdr.value = btn.getAttribute('data-member-cmdr');
            editMemberJob.value = btn.getAttribute('data-member-job');
            editMemberRank.value = btn.getAttribute('data-member-rank');
            editMemberStatus.checked = btn.getAttribute('data-member-status') === 'active';

            overlay.classList.remove('hidden-card');

            setTimeout(() => {
                editMemberName.focus();
            }, 100);
        });
    });

    const closeOverlay = () => {
        overlay.classList.add('hidden-card');
    };

    cancelBtn.addEventListener('click', closeOverlay);

    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) closeOverlay();
    });

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const btnSend = form.querySelector('.btn-send');
        const originalText = btnSend.textContent;

        btnSend.textContent = 'جاري الإرسال...';
        btnSend.style.opacity = '0.7';

        setTimeout(() => {
            btnSend.textContent = 'تم الحفظ!';
            btnSend.style.background = 'linear-gradient(135deg, #1e7e34, #28a745)';
            btnSend.style.boxShadow = '0 4px 15px rgba(40, 167, 69, 0.3)';

            setTimeout(() => {
                btnSend.textContent = originalText;
                btnSend.style.background = '';
                btnSend.style.boxShadow = '';
                btnSend.style.opacity = '1';
                closeOverlay();

                const editedId = editMemberId.value;
                const activeBtn = document.querySelector(`.member-btn[data-member-id="${editedId}"]`);

                if (activeBtn) {
                    activeBtn.setAttribute('data-member-name', editMemberName.value);
                    activeBtn.setAttribute('data-member-mil', editMemberMilNum.value);
                    activeBtn.setAttribute('data-member-pass', editMemberPassword.value);
                    activeBtn.setAttribute('data-member-unit', editMemberUnit.value);
                    activeBtn.setAttribute('data-member-cmdr', editMemberCmdr.value);
                    activeBtn.setAttribute('data-member-job', editMemberJob.value);
                    activeBtn.setAttribute('data-member-rank', editMemberRank.value);
                    activeBtn.setAttribute('data-member-status', editMemberStatus.checked ? 'active' : 'inactive');

                    activeBtn.querySelector('.member-name').textContent =
                        editMemberName.value + ' - ' + editMemberMilNum.value;

                    applyFilters();
                }
            }, 1000);
        }, 800);
    });

    applyFilters();
    const members = document.querySelectorAll('.member-btn');

    const normalize = (text) => {
        return (text || "")
            .trim()
            .replace(/\s+/g, " ");
    };

    const getInitials = (name) => {
        const clean = normalize(name);
        const parts = clean.split(" ");

        if (parts.length === 1) {
            return parts[0].charAt(0);
        }
        const first = parts[0].charAt(0);
        const last = parts[parts.length - 1].charAt(0);

        return `${first}.${last}`;
    };

    members.forEach(member => {
        const name = member.getAttribute('data-member-name');
        const avatar = member.querySelector('.member-avatar');

        if (name && avatar) {
            avatar.textContent = getInitials(name);
        }
    });
    const addOverlay = document.getElementById('memberAddOverlay');
    const openAddBtn = document.getElementById('openAddMember');
    const cancelAddBtn = document.getElementById('cancelAddBtn');
    const addForm = document.getElementById('memberAddForm');
    const membersGrid = document.querySelector('.members-grid');

    openAddBtn.addEventListener('click', () => {
        addOverlay.classList.remove('hidden-card');
    });

    const closeAdd = () => {
        addOverlay.classList.add('hidden-card');
    };

    cancelAddBtn.addEventListener('click', closeAdd);

    addOverlay.addEventListener('click', (e) => {
        if (e.target === addOverlay) closeAdd();
    });

    addForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('addMemberName').value;
        const mil = document.getElementById('addMemberMilNum').value;
        const pass = document.getElementById('addMemberPassword').value;
        const unit = document.getElementById('addMemberUnit').value;
        const cmdr = document.getElementById('addMemberCmdr').value;
        const job = document.getElementById('addMemberJob').value;
        const rank = document.getElementById('addMemberRank').value;
        const status = document.getElementById('addMemberStatus').checked ? "active" : "inactive";

        const id = Date.now();

        const btn = document.createElement('button');
        btn.className = 'member-btn';

        btn.setAttribute('data-member-id', id);
        btn.setAttribute('data-member-name', name);
        btn.setAttribute('data-member-mil', mil);
        btn.setAttribute('data-member-pass', pass);
        btn.setAttribute('data-member-unit', unit);
        btn.setAttribute('data-member-cmdr', cmdr);
        btn.setAttribute('data-member-job', job);
        btn.setAttribute('data-member-rank', rank);
        btn.setAttribute('data-member-status', status);

        btn.innerHTML = `
        <span class="member-avatar">${getInitials(name)}</span>
        <span class="member-name">${name}</span>
    `;

        membersGrid.appendChild(btn);

        addForm.reset();
        closeAdd();
    });
});