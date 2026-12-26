// const signupButton = document.getElementById("signupbtn");
//         const signupModal = document.getElementById("sign-up");
//         const loginBtn = document.getElementById("loginbtn");
//         const loginModal = document.getElementById("login");
//         const membershipInput = document.getElementById("utype");
//         const membershipDropdownItems = document.querySelectorAll("#sign-up .dropdown-item");
//         const membershipDropdownButton = document.getElementById("membershipDropdownButton");


    $(document).ready(function(){


         $("#signupbtn").click(function(){
           $("#signup-win").show(); 
           $("#login-win").hide();
            })

         $("#loginbtn").click(function(){
           $("#signup-win").hide(); 
           $("#login-win").show();
            })

         //$("#loginSubmit").click(function(){

        // var email = $("#signup-win #txtEmail").val();
        // var password = $("#signup-win #txtPwd").val();
        // var membership = $("#userTypeSelect").val();
        
        // // Generate current date formatted as YYYY-MM-DD
        // var currentDateTime = new Date().toISOString().slice(0, 10);

        // if(!email || !password || !membership) {
        //     alert("Pls fill all opt");
        //     return;
        // }

        // })
         
     
//         if(signupButton) {
//             signupButton.addEventListener("click", () => {
//                 if (signupModal) signupModal.style.display = "block";
//                 if (loginModal) loginModal.style.display = "none";
//             });
//         }

//         if (loginBtn) {
//             loginBtn.addEventListener("click", () => {
//                 if (loginModal) loginModal.style.display = "block";
//                 if (signupModal) signupModal.style.display = "none";
//             });
//         }

//         if (membershipInput && membershipDropdownItems.length > 0) {
//             membershipDropdownItems.forEach((item) => {
//                 item.addEventListener("click", () => {
//                     const value = item.textContent.trim();
//                     membershipInput.value = value;
//                     if (membershipDropdownButton) {
//                         // Keeps styling nice while updating label text
//                         membershipDropdownButton.innerHTML = `<span>${value}</span>`;
//                     }
//                 });
//             });
//         }

//         const signupSubmit = document.getElementById("signupSubmit");
// if (signupSubmit) {
//     signupSubmit.addEventListener("click", () => {
//         const email = document.getElementById("txtSignUpEmail").value;
//         const password = document.getElementById("txtSignUpPwd").value;
//         const membership = document.getElementById("utype").value; // This is your hidden input
//         let currentDateTime = new Date().toISOString().slice(0, 10);

//         if (!email || !password || !membership) {
//             alert("Please fill out all fields and select a membership type!");
//             return;
//         }

//         fetch("/signup", {
//             method: "POST",
//             headers: { "Content-Type": "application/json" },
//             body: JSON.stringify({ email, password, membership, currentDateTime })
//         })
//        .then(response => response.json()) // Reads the clean server JSON response object
//         .then(data => {
//             alert(data.message); // This alert popup will now trigger perfectly!
//             if (data.success) {
//                 window.location.reload(); // Refresh only if database save was successful
//             }
//         })
//         .catch(err => {
//             console.error("Fetch Error: ", err);
//             alert("Something went wrong connecting to the server.");
//         });
//         })
//     };

})