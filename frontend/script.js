
const form = document.getElementById("activityForm");
const table = document.getElementById("activityTable");
const emptyMessage = document.getElementById("emptyMessage");

let activities = JSON.parse(localStorage.getItem("activities")) || [
    {
        id: 1,
        title: "Prepare monthly training report",
        section: "Training",
        pic: "Ali",
        targetDate: "2027-01-15",
        status: "Ongoing"
    },
    {
        id: 2,
        title: "Monitor system performance",
        section: "Monitoring",
        pic: "Sarah",
        targetDate: "2027-01-20",
        status: "Pending"
    },
    {
        id: 3,
        title: "Update technical documentation",
        section: "Technical",
        pic: "John",
        targetDate: "2027-01-10",
        status: "Completed"
    }
];

function saveActivities() {
    localStorage.setItem("activities", JSON.stringify(activities));
}

function getDisplayStatus(activity) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const deadline = new Date(activity.targetDate + "T00:00:00");

    if (activity.status !== "Completed" && deadline < today) {
        return "Overdue";
    }

    return activity.status;
}

function renderActivities() {
    table.innerHTML = "";

    emptyMessage.hidden = activities.length > 0;

    activities.forEach((activity, index) => {
        const row = document.createElement("tr");
        const status = getDisplayStatus(activity);

        const values = [
            index + 1,
            activity.title,
            activity.section,
            activity.pic,
            activity.targetDate
        ];

        values.forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        const statusCell = document.createElement("td");
        const statusBadge = document.createElement("span");

        statusBadge.className = `status ${status}`;
        statusBadge.textContent = status;

        statusCell.appendChild(statusBadge);
        row.appendChild(statusCell);

        const actionCell = document.createElement("td");

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.className = "edit-btn";
        editButton.addEventListener("click", () => editActivity(activity.id));

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";
        deleteButton.addEventListener("click", () => deleteActivity(activity.id));

        actionCell.append(editButton, deleteButton);
        row.appendChild(actionCell);

        table.appendChild(row);
    });
}

// CREATE and UPDATE
form.addEventListener("submit", function(event) {
    event.preventDefault();

    const id = document.getElementById("editId").value;

    const activity = {
        title: document.getElementById("title").value.trim(),
        section: document.getElementById("section").value,
        pic: document.getElementById("pic").value.trim(),
        targetDate: document.getElementById("targetDate").value,
        status: document.getElementById("status").value
    };

    if (
        !activity.title ||
        !activity.section ||
        !activity.pic ||
        !activity.targetDate ||
        !activity.status
    ) {
        alert("Please complete all required fields.");
        return;
    }

    if (id) {
        activities = activities.map(item =>
            item.id === Number(id) ? { ...item, ...activity } : item
        );

        alert("Activity updated successfully!");
    } else {
        activities.push({
            id: Date.now(),
            ...activity
        });

        alert("Activity added successfully!");
    }

    saveActivities();
    renderActivities();
    resetForm();
});

// EDIT
function editActivity(id) {
    const activity = activities.find(item => item.id === id);

    if (!activity) return;

    document.getElementById("editId").value = activity.id;
    document.getElementById("title").value = activity.title;
    document.getElementById("section").value = activity.section;
    document.getElementById("pic").value = activity.pic;
    document.getElementById("targetDate").value = activity.targetDate;
    document.getElementById("status").value = activity.status;

    document.getElementById("formTitle").textContent = "Edit Activity";
    document.getElementById("submitButton").textContent = "Update Activity";
    document.getElementById("cancelButton").hidden = false;

    window.scrollTo({ top: 0, behavior: "smooth" });
}

// DELETE
function deleteActivity(id) {
    const confirmed = confirm("Are you sure you want to delete this activity?");

    if (!confirmed) return;

    activities = activities.filter(item => item.id !== id);

    saveActivities();
    renderActivities();

    alert("Activity deleted successfully!");

    if (Number(document.getElementById("editId").value) === id) {
        resetForm();
    }
}

// RESET FORM
function resetForm() {
    form.reset();

    document.getElementById("editId").value = "";
    document.getElementById("formTitle").textContent = "Add New Activity";
    document.getElementById("submitButton").textContent = "Add Activity";
    document.getElementById("cancelButton").hidden = true;
}

document.getElementById("cancelButton").addEventListener("click", resetForm);

// Display sample activities when the page opens
renderActivities();
