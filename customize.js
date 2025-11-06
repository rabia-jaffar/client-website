// ✅ Firebase Config
var firebaseConfig = {
  apiKey: "AIzaSyA8W_90JV_CJV6cN54LaWDpEn798w7EueE",
  authDomain: "final-website-718d8.firebaseapp.com",
  databaseURL: "https://final-website-718d8-default-rtdb.firebaseio.com/",
  projectId: "final-website-718d8",
  storageBucket: "final-website-718d8.appspot.com",
  messagingSenderId: "552240977818",
  appId: "1:552240977818:web:71b2fb259e36175b50cc23"
};
firebase.initializeApp(firebaseConfig);
var db = firebase.database();

// ✅ Toggle Navbar
function toggleMenu() {
  var navLinks = document.getElementById('navLinks');
  navLinks.classList.toggle('show');
}


var form = document.getElementById("customForm");

if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    // Get form values
    var name = document.getElementById("name").value;
    var email = document.getElementById("email").value;
    var occasion = document.getElementById("occasion").value;
    var idea = document.getElementById("idea").value;
    var fileInput = document.getElementById("file");
    var fileName = fileInput.value ? fileInput.value.split("\\").pop() : "No file";

    // Save data in Firebase Database
    firebase.database().ref("CustomizeOrders").push({
      name: name,
      email: email,
      occasion: occasion,
      idea: idea,
      file: fileName
    }).then(function () {
      Swal.fire("Success!", "Your custom order has been submitted!", "success");
      form.reset();
    }).catch(function (error) {
      Swal.fire("Error!", "Something went wrong while submitting!", "error");
      console.log(error);
    });
  });
}

