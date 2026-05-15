function saveDonor() {

    let name =
        document.getElementById("name").value;

    let blood =
        document.getElementById("blood").value;

    let phone =
        document.getElementById("phone").value;

    let location =
        document.getElementById("location").value;

    let availability =
        document.getElementById("availability").value;



    if(name === "" ||
       blood === "" ||
       phone === "" ||
       location === "" ||
       availability === "") {

        alert("Please fill all fields");

        return;
    }



    let donor = {

        name: name,

        blood: blood,

        phone: phone,

        location: location,

        availability: availability,

        approval: "Pending",

        date:
            new Date().toLocaleDateString(),

        time:
            new Date().toLocaleTimeString()
    };



    let donors =
        JSON.parse(localStorage.getItem("donors")) || [];



    donors.push(donor);



    localStorage.setItem(
        "donors",
        JSON.stringify(donors)
    );



    alert("Donor Registered Successfully");



    document.getElementById("name").value = "";

    document.getElementById("blood").value = "";

    document.getElementById("phone").value = "";

    document.getElementById("location").value = "";
}





function searchDonor() {

    let searchLocation =
        document.getElementById("searchLocation").value;

    let searchBlood =
        document.getElementById("searchBlood").value;



    let donors =
        JSON.parse(localStorage.getItem("donors")) || [];



    let resultDiv =
        document.getElementById("result");



    resultDiv.innerHTML = "";



    let found = false;



    donors.forEach(function(donor) {

        if(

            donor.blood.toLowerCase() ===
            searchBlood.toLowerCase()

            &&

            donor.location.toLowerCase() ===
            searchLocation.toLowerCase()

            &&

            donor.availability === "Available"

        ) {

            resultDiv.innerHTML +=
            `
            <div class="card">

                <h3>${donor.name}</h3>

                <p>
                    Blood Group:
                    ${donor.blood}
                </p>

                <p>
                    Phone:
                    ${donor.phone}
                </p>

                <p>
                    Location:
                    ${donor.location}
                </p>

                <p>
                    Status:
                    ${donor.availability}
                </p>

                <p>
                    Approval:
                    ${donor.approval}
                </p>

                <p>
                    Date:
                    ${donor.date}
                </p>

                <p>
                    Time:
                    ${donor.time}
                </p>

                <a href="https://wa.me/91${donor.phone}"
                   target="_blank">

                    <button>
                        WhatsApp
                    </button>

                </a>

            </div>
            `;

            found = true;
        }
    });



    if(!found) {

        resultDiv.innerHTML =
            "<p>No Donor Found</p>";
    }
}





function signupUser() {

    let name =
        document.getElementById("signupName").value;

    let email =
        document.getElementById("signupEmail").value;

    let password =
        document.getElementById("signupPassword").value;



    if(name === "" ||
       email === "" ||
       password === "") {

        alert("Please fill all fields");

        return;
    }



    let user = {

        name: name,

        email: email,

        password: password
    };



    localStorage.setItem(
        "user",
        JSON.stringify(user)
    );



    alert("Signup Successful");



    window.location.href = "login.html";
}





function loginUser() {

    let email =
        document.getElementById("loginEmail").value;

    let password =
        document.getElementById("loginPassword").value;



    let savedUser =
        JSON.parse(localStorage.getItem("user"));



    if(savedUser === null) {

        alert("No user found");

        return;
    }



    if(email === savedUser.email &&
       password === savedUser.password) {

        alert("Login Successful");

        window.location.href = "index.html";

    }

    else {

        alert("Invalid Email or Password");
    }
}





function loadAdminDashboard() {

    let donors =
        JSON.parse(localStorage.getItem("donors")) || [];



    let requests =
        JSON.parse(localStorage.getItem("requests")) || [];



    let donorCount =
        document.getElementById("donorCount");



    let requestCount =
        document.getElementById("requestCount");



    let adminDonors =
        document.getElementById("adminDonors");



    let adminRequests =
        document.getElementById("adminRequests");



    let stats =
        document.getElementById("stats");



    let chart =
        document.getElementById("chart");



    if(!donorCount || !requestCount)
        return;



    donorCount.innerText = donors.length;

    requestCount.innerText = requests.length;



    let oPositive = 0;

    let aPositive = 0;

    let bPositive = 0;

    let abPositive = 0;



    donors.forEach(function(donor){

        if(donor.blood === "O+") {

            oPositive++;
        }

        else if(donor.blood === "A+") {

            aPositive++;
        }

        else if(donor.blood === "B+") {

            bPositive++;
        }

        else if(donor.blood === "AB+") {

            abPositive++;
        }
    });



    stats.innerHTML =

    `
    <div class="card">

        <h3>Blood Group Statistics</h3>

        <p>O+ Donors: ${oPositive}</p>

        <p>A+ Donors: ${aPositive}</p>

        <p>B+ Donors: ${bPositive}</p>

        <p>AB+ Donors: ${abPositive}</p>

    </div>
    `;



    chart.innerHTML =

    `
    <div class="chart-bar o-positive"
         style="width:${oPositive * 40}px">

         O+ : ${oPositive}

    </div>

    <div class="chart-bar a-positive"
         style="width:${aPositive * 40}px">

         A+ : ${aPositive}

    </div>

    <div class="chart-bar b-positive"
         style="width:${bPositive * 40}px">

         B+ : ${bPositive}

    </div>

    <div class="chart-bar ab-positive"
         style="width:${abPositive * 40}px">

         AB+ : ${abPositive}

    </div>
    `;



    adminDonors.innerHTML = "";



    donors.forEach(function(donor, index){

        adminDonors.innerHTML +=

        `
        <div class="card">

            <h3>${donor.name}</h3>

            <p>
                Blood Group:
                ${donor.blood}
            </p>

            <p>
                Phone:
                ${donor.phone}
            </p>

            <p>
                Location:
                ${donor.location}
            </p>

            <p>
                Status:
                ${donor.availability}
            </p>

            <p>
                Approval:
                ${donor.approval}
            </p>

            <p>
                Date:
                ${donor.date}
            </p>

            <p>
                Time:
                ${donor.time}
            </p>

            <button onclick="acceptDonor(${index})">
                Accept
            </button>

            <button onclick="rejectDonor(${index})">
                Reject
            </button>

            <button onclick="editDonor(${index})">
                Edit
            </button>

            <button onclick="deleteDonor(${index})">
                Delete
            </button>

        </div>
        `;
    });



    adminRequests.innerHTML = "";



    requests.forEach(function(request){

        adminRequests.innerHTML +=

        `
        <div class="card">

            <h3>${request.patientName}</h3>

            <p>
                Blood Needed:
                ${request.bloodNeeded}
            </p>

            <p>
                Hospital:
                ${request.hospital}
            </p>

            <p>
                Contact:
                ${request.contact}
            </p>

            <p>
                Date:
                ${request.date}
            </p>

            <p>
                Time:
                ${request.time}
            </p>

        </div>
        `;
    });
}





loadAdminDashboard();





function deleteDonor(index) {

    let donors =
        JSON.parse(localStorage.getItem("donors")) || [];



    donors.splice(index, 1);



    localStorage.setItem(
        "donors",
        JSON.stringify(donors)
    );



    alert("Donor Deleted");



    loadAdminDashboard();
}





function editDonor(index) {

    let donors =
        JSON.parse(localStorage.getItem("donors")) || [];



    let donor = donors[index];



    let newName =
        prompt("Edit Name", donor.name);



    let newBlood =
        prompt("Edit Blood Group", donor.blood);



    let newPhone =
        prompt("Edit Phone", donor.phone);



    let newLocation =
        prompt("Edit Location", donor.location);



    let newAvailability =
        prompt(
            "Edit Availability",
            donor.availability
        );



    donors[index] = {

        name: newName,

        blood: newBlood,

        phone: newPhone,

        location: newLocation,

        availability: newAvailability,

        approval: donor.approval,

        date: donor.date,

        time: donor.time
    };



    localStorage.setItem(
        "donors",
        JSON.stringify(donors)
    );



    alert("Donor Updated");



    loadAdminDashboard();
}





function saveRequest() {

    let patientName =
        document.getElementById("patientName").value;

    let bloodNeeded =
        document.getElementById("bloodNeeded").value;

    let hospital =
        document.getElementById("hospital").value;

    let contact =
        document.getElementById("contact").value;



    if(patientName === "" ||
       bloodNeeded === "" ||
       hospital === "" ||
       contact === "") {

        alert("Please fill all fields");

        return;
    }



    let request = {

        patientName: patientName,

        bloodNeeded: bloodNeeded,

        hospital: hospital,

        contact: contact,

        date:
            new Date().toLocaleDateString(),

        time:
            new Date().toLocaleTimeString()
    };



    let requests =
        JSON.parse(localStorage.getItem("requests")) || [];



    requests.push(request);



    localStorage.setItem(
        "requests",
        JSON.stringify(requests)
    );



    alert("Emergency Request Submitted");



    document.getElementById("patientName").value = "";

    document.getElementById("bloodNeeded").value = "";

    document.getElementById("hospital").value = "";

    document.getElementById("contact").value = "";
}





function acceptDonor(index) {

    let donors =
        JSON.parse(localStorage.getItem("donors")) || [];



    donors[index].approval = "Accepted";



    localStorage.setItem(
        "donors",
        JSON.stringify(donors)
    );



    alert("Donor Accepted");



    loadAdminDashboard();
}





function rejectDonor(index) {

    let donors =
        JSON.parse(localStorage.getItem("donors")) || [];



    donors[index].approval = "Rejected";



    localStorage.setItem(
        "donors",
        JSON.stringify(donors)
    );



    alert("Donor Rejected");



    loadAdminDashboard();
}

function logoutUser() {

    alert("Logged Out Successfully");

    window.location.href = "login.html";
}

function chatBot() {

    let message =
        document.getElementById("userMessage")
        .value
        .toLowerCase();



    let reply = "";



    if(message.includes("blood")) {

        reply =
        "Please go to Search Donor page and search by blood group.";
    }



    else if(message.includes("emergency")) {

        reply =
        "Please submit emergency blood request immediately.";
    }



    else if(message.includes("ambulance")) {

        reply =
        "Go to Ambulance page for emergency contacts.";
    }



    else if(message.includes("donor")) {

        reply =
        "You can register as donor in Register Donor page.";
    }



    else if(message.includes("register")) {

        reply =
        "Open Register Donor page and fill donor details.";
    }



    else if(message.includes("search")) {

        reply =
        "Go to Search Donor page and enter blood group and location.";
    }



    else if(message.includes("fever")) {

        reply =
        "Take proper rest and drink enough water.";
    }



    else if(message.includes("cold")) {

        reply =
        "Drink warm water and avoid cold food.";
    }



    else if(message.includes("cough")) {

        reply =
        "Take warm fluids and consult doctor if cough continues.";
    }



    else if(message.includes("headache")) {

        reply =
        "Take proper sleep and avoid stress.";
    }



    else if(message.includes("stomach pain")) {

        reply =
        "Eat light food and consult doctor if pain increases.";
    }



    else if(message.includes("hospital")) {

        reply =
        "Please contact nearby hospital for emergency support.";
    }



    else if(message.includes("help")) {

        reply =
        "I can help you with donors, blood requests, ambulance, and healthcare guidance.";
    }



    else if(message.includes("hello") ||
            message.includes("hi")) {

        reply =
        "Hello! Welcome to Rakta Seva AI Assistant.";
    }



    else {

        reply =
        "Please consult nearby hospital or healthcare professional.";
    }



    document.getElementById("botReply")
    .innerText = reply;
}