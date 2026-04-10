let issues = [];

// Add new issue
function addIssue() {
    const title = document.getElementById("title").value.trim();
    const description = document.getElementById("description").value.trim();

    if (title === "" || description === "") {
        alert("Please enter title and description");
        return;
    }

    const issue = {
        id: Date.now(),
        title: title,
        description: description,
        status: "Open"
    };

    issues.push(issue);

    document.getElementById("title").value = "";
    document.getElementById("description").value = "";

    loadIssues();
}

// Toggle issue status
function toggleStatus(id) {
    issues = issues.map(issue => {
        if (issue.id === id) {
            issue.status = issue.status === "Open" ? "Closed" : "Open";
        }
        return issue;
    });

    loadIssues();
}

// Load and filter issues
function loadIssues() {
    const filter = document.getElementById("filter").value;
    const issueList = document.getElementById("issueList");

    issueList.innerHTML = "";

    const filteredIssues = issues.filter(issue => {
        return filter === "All" || issue.status === filter;
    });

    filteredIssues.forEach(issue => {
        const li = document.createElement("li");

        li.innerHTML = `
            <strong>${issue.title}</strong> - ${issue.description}
            <br>Status: <b>${issue.status}</b>
            <br>
            <button onclick="toggleStatus(${issue.id})">
                Toggle Status
            </button>
        `;

        issueList.appendChild(li);
    });
}
