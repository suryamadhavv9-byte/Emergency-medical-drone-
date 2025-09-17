function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

// OTP Simulation
function sendOTP() {
  document.getElementById("otpInput").style.display = "block";
  document.getElementById("verifyOtpBtn").style.display = "block";
  alert("OTP sent via SMS (demo).");
}

function verifyOTP() {
  showScreen("user-type-screen");
}

// User selection
function selectUser(type) {
  if (type === "patient") {
    showScreen("patient-screen");
  } else {
    showScreen("family-verification-screen");
  }
}

// Patient side
function addFamily() {
  const num = document.getElementById("familyNumber").value;
  const name = document.getElementById("familyName").value;
  if (num && name) {
    const li = document.createElement("li");
    li.textContent = `${name} (${num})`;
    document.getElementById("familyList").appendChild(li);
    document.getElementById("familyNumber").value = "";
    document.getElementById("familyName").value = "";
    alert("Family member added.");
  }
}

function sendEmergency() {
  // No sound for patient side
  alert("Emergency triggered! Family members will be alerted.");
  // Family app would get sound
  localStorage.setItem("emergencyTriggered", "true");
}

// Family side
function verifyPatient() {
  const patientNum = document.getElementById("patientNumber").value;
  if (patientNum) {
    alert("Patient verified successfully!");
    showScreen("family-dashboard");
    checkEmergency();
  } else {
    alert("Enter patient number.");
  }
}

function checkEmergency() {
  const emergency = localStorage.getItem("emergencyTriggered");
  if (emergency === "true") {
    document.getElementById("alertSection").innerHTML =
      "<div style='color:red; font-size:18px; font-weight:bold;'>EMERGENCY ALERT!</div>";
    document.getElementById("alertSound").play();
  }
}

// Video Call simulation
function startVideoCall() {
  showScreen("video-call-screen");
  document.getElementById("video-text").textContent = "Video Call: Patient ↔ Family";
}

function stopVideoCall() {
  alert("Video call ended.");
  showScreen("family-dashboard");
}