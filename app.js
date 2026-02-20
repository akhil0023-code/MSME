/* ---------------- Login Page ---------------- */
const loginForm = document.getElementById("loginForm");

if(loginForm){
    loginForm.addEventListener("submit", function(e){
        e.preventDefault();

        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value.trim();

        if(email && password){
            localStorage.setItem("userLoggedIn","true");
            window.location.href="apply.html";
        } else {
            alert("Enter valid credentials");
        }
    });
}


/* ---------------- Loan Application Page ---------------- */
const loanForm = document.getElementById("loanForm");
if(loanForm){
    loanForm.addEventListener("submit", e=>{
        e.preventDefault();
        const business = document.getElementById("business").value.trim();
        const revenue = parseFloat(document.getElementById("revenue").value);
        const years = parseInt(document.getElementById("years").value);
        const amount = parseFloat(document.getElementById("amount").value);

        if(!business || !revenue || !years || !amount){
            alert("Enter valid details");
            return;
        }

        // Simple eligibility score
        let score=0;
        if(revenue>500000) score+=3; else if(revenue>200000) score+=2; else score+=1;
        if(years>=3) score+=2; else score+=1;

        localStorage.setItem("eligibilityScore",score);
        localStorage.setItem("loanAmount",amount);
        localStorage.setItem("businessName",business);

        window.location.href="offers.html";
    });
}

/* ---------------- Loan Offers Page ---------------- */
const offersDiv = document.getElementById("offers");
if(offersDiv){
    const score = parseInt(localStorage.getItem("eligibilityScore"));
    const amount = localStorage.getItem("loanAmount");

   let lenders = [];

if(score >= 5){
    lenders = [
        {name:"HDFC Bank", interest:11},
        {name:"ICICI Bank", interest:12},
        {name:"Axis Bank", interest:12.5},
        {name:"Bank of Baroda", interest:13}
    ];
}
else if(score >= 3  ){
    lenders = [
        {name:"Tata Capital", interest:14},
        {name:"Bajaj Finserv", interest:15},
        {name:"L&T Finance", interest:15.5}
    ];
}
else{
    lenders = [
        {name:"LendingKart", interest:17},
        {name:"FlexiLoans", interest:18},
        {name:"MoneyTap", interest:19}
    ];
}

    lenders.forEach(l=>{
        offersDiv.innerHTML+=`
        <div class="card">
            <h3>${l.name}</h3>
            <p>Loan Amount: ${amount}</p>
            <p>Interest Rate: ${l.interest}%</p>
            <button onclick="selectLender('${l.name}')">Select</button>
        </div>`;
    });
}

function selectLender(name){
    localStorage.setItem("selectedLender",name);
    localStorage.setItem("applicationStatus","Under Review");
    window.location.href="status.html";
}

function goStatus(){
    window.location.href="status.html";
}

/* ---------------- Application Status Page ---------------- */
const lenderNameSpan=document.getElementById("lenderName");
const statusTextSpan=document.getElementById("statusText");

if(lenderNameSpan && statusTextSpan){
    lenderNameSpan.innerText = localStorage.getItem("selectedLender") || "N/A";
    statusTextSpan.innerText = localStorage.getItem("applicationStatus") || "Not Submitted";
}

function goHome(){
    window.location.href="index.html";
}
