window.onload = init;

function init() {
    const root = document.getElementById('main');

    const header = document.createElement('header');
    const mainSection = document.createElement('main');
    const footer = document.createElement('footer');

    root.appendChild(header);
    root.appendChild(mainSection);
    root.appendChild(footer);

    const headerButtonsNames = ['User Rating', 'News', 'Contacts', 'About'];
    const headerContainer = document.createElement('div');
    header.appendChild(headerContainer);

    headerButtonsNames.forEach(function (name) {
        const btn = document.createElement('button');
        btn.textContent = name;
        btn.addEventListener('click', function () {
            setContentTitle(name);
        });
        headerContainer.appendChild(btn);
    });

    const leftPanel = document.createElement('div');
    leftPanel.id = 'leftPanel';
    leftPanel.className = 'panel';

    const contentPanel = document.createElement('div');
    contentPanel.id = 'content';
    contentPanel.className = 'panel';

    const rightPanel = document.createElement('div');
    rightPanel.id = 'rightPanel';
    rightPanel.className = 'panel';

    mainSection.appendChild(leftPanel);
    mainSection.appendChild(contentPanel);
    mainSection.appendChild(rightPanel);

    leftPanel.appendChild(createLoader());
    contentPanel.appendChild(createLoader());
    rightPanel.appendChild(createLoader());

    const currentUsersDiv = document.createElement('div');
    currentUsersDiv.id = 'currentUsers';
    currentUsersDiv.textContent = 'Current users: 0';

    const newUsersDiv = document.createElement('div');
    newUsersDiv.id = 'newUsers';
    newUsersDiv.textContent = 'New users: -';

    footer.appendChild(currentUsersDiv);
    footer.appendChild(newUsersDiv);

    const newUsers = getNewUsers();
    const nicknames = newUsers.map(function (u) {
        return u.firstname;
    }).join(', ');
    newUsersDiv.textContent = 'New users: ' + nicknames;

    setTimeout(function () {
        const contentLoader = contentPanel.querySelector('.loader-wrapper');
        if (contentLoader) {
            contentPanel.removeChild(contentLoader);
        }

        const title = document.createElement('h2');
        title.id = 'contentTitle';
        title.textContent = '';
        contentPanel.appendChild(title);

        const getUsersBtn = document.createElement('button');
        getUsersBtn.id = 'getUsersBtn';
        getUsersBtn.textContent = 'Get Users';
        contentPanel.appendChild(getUsersBtn);

        getUsersBtn.addEventListener('click', onGetUsersClick);
    }, 1000);

    setTimeout(function () {
        const leftLoader = leftPanel.querySelector('.loader-wrapper');
        if (leftLoader) {
            leftPanel.removeChild(leftLoader);
        }
    }, 1000);

    setTimeout(function () {
        const rightLoader = rightPanel.querySelector('.loader-wrapper');
        if (rightLoader) {
            rightPanel.removeChild(rightLoader);
        }

    }, 1000);
}

function createLoader() {
    const wrapper = document.createElement('div');
    wrapper.className = 'loader-wrapper';

    const loader = document.createElement('div');
    loader.className = 'loader';

    wrapper.appendChild(loader);
    return wrapper;
}

function setContentTitle(text) {
    const title = document.getElementById('contentTitle');
    if (title) {
        title.textContent = text;
    }
}

function onGetUsersClick() {
    const btn = document.getElementById('getUsersBtn');
    const contentPanel = document.getElementById('content');

    btn.disabled = true;
    btn.textContent = 'Loading...';

    const oldTable = contentPanel.querySelector('table');
    if (oldTable) {
        contentPanel.removeChild(oldTable);
    }

    fetchUsers().then(function (users) {
        buildUsersTable(users);
        btn.disabled = false;
        btn.textContent = 'Get Users';

        updateFromTable();
    });
}

function buildUsersTable(users) {
    const contentPanel = document.getElementById('content');

    const table = document.createElement('table');
    table.id = 'usersTable';

    const thead = document.createElement('thead');
    const headRow = document.createElement('tr');

    const thLast = document.createElement('th');
    thLast.textContent = 'Lastname';

    const thFirst = document.createElement('th');
    thFirst.textContent = 'Firstname';

    const thScore = document.createElement('th');
    thScore.textContent = 'Score';

    headRow.appendChild(thLast);
    headRow.appendChild(thFirst);
    headRow.appendChild(thScore);
    thead.appendChild(headRow);
    table.appendChild(thead);

    const tbody = document.createElement('tbody');

    users.forEach(function (user) {
        const row = document.createElement('tr');

        const tdLast = document.createElement('td');
        tdLast.textContent = user.lastname;

        const tdFirst = document.createElement('td');
        tdFirst.textContent = user.firstname;

        const tdScore = document.createElement('td');
        tdScore.textContent = user.score;

        row.appendChild(tdLast);
        row.appendChild(tdFirst);
        row.appendChild(tdScore);

        tbody.appendChild(row);
    });

    table.appendChild(tbody);
    contentPanel.appendChild(table);

    thLast.style.cursor = 'pointer';
    thLast.addEventListener('click', function () {
        sortTableByLastname();
    });
}

function sortTableByLastname() {
    const table = document.getElementById('usersTable');
    if (!table) return;

    const tbody = table.querySelector('tbody');
    const rows = Array.from(tbody.rows);

    rows.sort(function (a, b) {
        const aText = a.cells[0].textContent.toLowerCase();
        const bText = b.cells[0].textContent.toLowerCase();

        if (aText < bText) return -1;
        if (aText > bText) return 1;
        return 0;
    });

    rows.forEach(function (row) {
        tbody.appendChild(row);
    });
}

function updateFromTable() {
    const table = document.getElementById('usersTable');
    const currentUsersDiv = document.getElementById('currentUsers');

    if (!table || !currentUsersDiv) return;

    const tbody = table.querySelector('tbody');
    const rows = Array.from(tbody.rows);

    let count = rows.length;

    currentUsersDiv.textContent = 'Current users: ' + count;
}