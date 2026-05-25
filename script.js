let leads = JSON.parse(localStorage.getItem("leads")) || [];

displayLeads(leads);
updateStats();

setTimeout(() => {
    createChart();
}, 100);

function addLead(){

    let clientName =
    document.getElementById("clientName").value;

    let companyName =
    document.getElementById("companyName").value;

    let email =
    document.getElementById("email").value;

    let phone =
    document.getElementById("phone").value;

    let status =
    document.getElementById("status").value;

    if(clientName === "" ||
       companyName === "" ||
       email === "" ||
       phone === ""){

        alert("Please fill all fields");
        return;
    }

    let lead = {
        clientName,
        companyName,
        email,
        phone,
        status
    };

    leads.push(lead);

    localStorage.setItem(
        "leads",
        JSON.stringify(leads)
    );

    displayLeads(leads);

    updateStats();

    createChart();

    showNotification(
        "Lead Added Successfully"
    );

    document.getElementById("clientName").value = "";
    document.getElementById("companyName").value = "";
    document.getElementById("email").value = "";
    document.getElementById("phone").value = "";
}

function displayLeads(data){

    let leadList =
    document.getElementById("lead-list");

    leadList.innerHTML = "";

    data.forEach((lead,index)=>{

        leadList.innerHTML += `

        <div class="lead-card">

            <h3>${lead.clientName}</h3>

            <p>
                <strong>Company:</strong>
                ${lead.companyName}
            </p>

            <p>
                <strong>Email:</strong>
                ${lead.email}
            </p>

            <p>
                <strong>Phone:</strong>
                ${lead.phone}
            </p>

            <span class="status">
                ${lead.status}
            </span>

            <br><br>

            <button onclick="editLead(${index})">
                Edit
            </button>

            <button class="delete-btn"
            onclick="deleteLead(${index})">

                Delete

            </button>

        </div>
        `;
    });
}

function deleteLead(index){

    leads.splice(index,1);

    localStorage.setItem(
        "leads",
        JSON.stringify(leads)
    );

    displayLeads(leads);

    updateStats();

    createChart();

    showNotification(
        "Lead Deleted Successfully"
    );
}

function editLead(index){

    document.getElementById("clientName").value =
    leads[index].clientName;

    document.getElementById("companyName").value =
    leads[index].companyName;

    document.getElementById("email").value =
    leads[index].email;

    document.getElementById("phone").value =
    leads[index].phone;

    document.getElementById("status").value =
    leads[index].status;

    leads.splice(index,1);

    localStorage.setItem(
        "leads",
        JSON.stringify(leads)
    );

    displayLeads(leads);

    updateStats();

    createChart();

    showNotification(
        "Lead Ready For Editing"
    );
}

function searchLead(){

    let search =
    document.getElementById("search")
    .value.toLowerCase();

    let filtered =
    leads.filter(lead =>
        lead.clientName
        .toLowerCase()
        .includes(search)
    );

    displayLeads(filtered);
}

function updateStats(){

    document.getElementById("totalLeads")
    .innerText = leads.length;

    let interested =
    leads.filter(lead =>
        lead.status === "Interested"
    ).length;

    document.getElementById("interestedLeads")
    .innerText = interested;

    let follow =
    leads.filter(lead =>
        lead.status === "Follow Up"
    ).length;

    document.getElementById("followLeads")
    .innerText = follow;
}

function createChart(){

    let chart =
    Chart.getChart("leadChart");

    if(chart){
        chart.destroy();
    }

    let interested =
    leads.filter(lead =>
        lead.status === "Interested"
    ).length;

    let follow =
    leads.filter(lead =>
        lead.status === "Follow Up"
    ).length;

    let newLead =
    leads.filter(lead =>
        lead.status === "New Lead"
    ).length;

    const ctx =
    document.getElementById("leadChart");

    new Chart(ctx, {

        type: "bar",

        data: {

            labels: [
                "New Leads",
                "Interested",
                "Follow Up"
            ],

            datasets: [{

                label: "Lead Statistics",

                data: [
                    newLead,
                    interested,
                    follow
                ],

                borderWidth: 1

            }]
        },

        options: {

            responsive:true,

            scales: {

                y: {
                    beginAtZero:true
                }
            }
        }
    });
}

function showNotification(message){

    let notification =
    document.getElementById("notification");

    notification.innerText = message;

    notification.style.display = "block";

    setTimeout(() => {

        notification.style.display = "none";

    },2000);
}

let darkBtn =
document.getElementById("darkModeBtn");

darkBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark-mode");

});
async function exportPDF(){

    const { jsPDF } = window.jspdf;

    const doc = new jsPDF();

    doc.setFontSize(18);

    doc.text(
        "Client Lead Report",
        20,
        20
    );

    let y = 40;

    leads.forEach((lead,index)=>{

        doc.text(
            `${index + 1}. ${lead.clientName}`,
            20,
            y
        );

        doc.text(
            `Company: ${lead.companyName}`,
            20,
            y + 10
        );

        doc.text(
            `Email: ${lead.email}`,
            20,
            y + 20
        );

        doc.text(
            `Phone: ${lead.phone}`,
            20,
            y + 30
        );

        doc.text(
            `Status: ${lead.status}`,
            20,
            y + 40
        );

        y += 60;
    });

    doc.save("CRM-Leads.pdf");

    showNotification(
        "PDF Downloaded Successfully"
    );
}