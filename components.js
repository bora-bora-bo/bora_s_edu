
const students = ['성주원', '정민호', '남예지', '한서완', '권세은', '이현석'];

const symbols = {
    student: ['assets/student-symbol-1.svg', 'assets/student-symbol-2.svg', 'assets/student-symbol-3.svg'],
    teacher: ['assets/teacher-symbol-1.svg', 'assets/teacher-symbol-2.svg', 'assets/teacher-symbol-3.svg'],
    class: ['assets/class-symbol-1.svg', 'assets/class-symbol-2.svg', 'assets/class-symbol-3.svg'],
};

let currentStudent = null;
let selectedSymbols = {
    student: null,
    teacher: null,
    class: null,
};

function navigateTo(renderFunction, app, args) {
    app.innerHTML = '';
    renderFunction(app, args);
}

export function renderStudentSelection(app) {
    const container = document.createElement('div');
    container.className = 'container student-selection';

    const title = document.createElement('h1');
    title.textContent = '누구인가요?';
    container.appendChild(title);

    const studentList = document.createElement('div');
    studentList.className = 'student-list';

    students.forEach(student => {
        const button = document.createElement('button');
        button.textContent = student;
        button.addEventListener('click', () => {
            currentStudent = student;
            navigateTo(renderSymbolSelection, app, 1);
        });
        studentList.appendChild(button);
    });

    container.appendChild(studentList);

    const historyButton = document.createElement('button');
    historyButton.textContent = '내가 만든 로고 보기';
    historyButton.className = 'history-button';
    historyButton.addEventListener('click', () => {
        navigateTo(renderLogoHistory, app);
    });
    container.appendChild(historyButton);

    app.appendChild(container);
}

export function renderSymbolSelection(app, step) {
    const container = document.createElement('div');
    container.className = 'container symbol-selection';

    const title = document.createElement('h1');
    const stepKey = Object.keys(symbols)[step - 1];
    title.textContent = `Step ${step}: ${stepKey.charAt(0).toUpperCase() + stepKey.slice(1)} Symbol`;
    container.appendChild(title);

    const symbolContainer = document.createElement('div');
    symbolContainer.className = 'symbol-container';

    symbols[stepKey].forEach(symbolSrc => {
        const button = document.createElement('button');
        const img = document.createElement('img');
        img.src = symbolSrc;
        button.appendChild(img);
        button.addEventListener('click', () => {
            selectedSymbols[stepKey] = symbolSrc;
            if (step < 3) {
                navigateTo(renderSymbolSelection, app, step + 1);
            } else {
                navigateTo(renderLogo, app);
            }
        });
        symbolContainer.appendChild(button);
    });

    container.appendChild(symbolContainer);

    const backButton = document.createElement('button');
    backButton.textContent = '이전 단계';
    backButton.addEventListener('click', () => {
        if (step > 1) {
            navigateTo(renderSymbolSelection, app, step - 1);
        } else {
            navigateTo(renderStudentSelection, app);
        }
    });
    container.appendChild(backButton);

    app.appendChild(container);
}

export function renderLogo(app) {
    const container = document.createElement('div');
    container.className = 'container logo-display';

    const title = document.createElement('h1');
    title.textContent = '내가 만든 우리 반 로고';
    container.appendChild(title);

    const logoContainer = document.createElement('div');
    logoContainer.className = 'logo-container';

    Object.values(selectedSymbols).forEach(symbolSrc => {
        if (symbolSrc) {
            const img = document.createElement('img');
            img.src = symbolSrc;
            logoContainer.appendChild(img);
        }
    });

    container.appendChild(logoContainer);

    const saveButton = document.createElement('button');
    saveButton.textContent = '로고 저장하기';
    saveButton.addEventListener('click', () => {
        const logoData = {
            student: currentStudent,
            symbols: { ...selectedSymbols },
            timestamp: new Date().toISOString(),
        };

        let logoHistory = JSON.parse(localStorage.getItem('logoHistory')) || [];
        logoHistory.push(logoData);
        localStorage.setItem('logoHistory', JSON.stringify(logoHistory));
        alert('로고가 저장되었습니다!');
    });

    container.appendChild(saveButton);

    const backButton = document.createElement('button');
    backButton.textContent = '다시 만들기';
    backButton.addEventListener('click', () => {
        selectedSymbols = { student: null, teacher: null, class: null };
        navigateTo(renderStudentSelection, app);
    });

    container.appendChild(backButton);
    app.appendChild(container);
}

export function renderLogoHistory(app) {
    const container = document.createElement('div');
    container.className = 'container logo-history';

    const title = document.createElement('h1');
    title.textContent = '내가 만든 로고들';
    container.appendChild(title);

    const logoList = document.createElement('div');
    logoList.className = 'logo-list';

    let logoHistory = JSON.parse(localStorage.getItem('logoHistory')) || [];

    if (currentStudent) {
        logoHistory = logoHistory.filter(logo => logo.student === currentStudent);
    }

    if (logoHistory.length === 0) {
        const noLogoText = document.createElement('p');
        noLogoText.textContent = '아직 만든 로고가 없습니다.';
        logoList.appendChild(noLogoText);
    }

    logoHistory.forEach(logoData => {
        const logoItem = document.createElement('div');
        logoItem.className = 'logo-item';

        const logoContainer = document.createElement('div');
        logoContainer.className = 'logo-container';

        Object.values(logoData.symbols).forEach(symbolSrc => {
            if (symbolSrc) {
                const img = document.createElement('img');
                img.src = symbolSrc;
                logoContainer.appendChild(img);
            }
        });

        logoItem.appendChild(logoContainer);
        logoList.appendChild(logoItem);
    });

    container.appendChild(logoList);

    const backButton = document.createElement('button');
    backButton.textContent = '처음으로';
    backButton.addEventListener('click', () => {
        navigateTo(renderStudentSelection, app);
    });

    container.appendChild(backButton);
    app.appendChild(container);
}
