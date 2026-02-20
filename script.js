<script>

(function(){
    emailjs.init("YOUR_PUBLIC_KEY"); // EmailJS public key
})();

$("#contactForm").submit(function(e){

    e.preventDefault();

    let name = $("#name").val().trim();
    let email = $("#email").val().trim();
    let subject = $("#subject").val().trim();
    let message = $("#message").val().trim();

    // Message box
    let msgBox = $("#formMsg");

    // ===== Validation =====

    if(name === "" || email === "" || subject === "" || message === ""){
        msgBox.css("color","red").text("All fields are required!");
        return;
    }

    // Email pattern
    let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

    if(!email.match(emailPattern)){
        msgBox.css("color","red").text("Enter valid email address!");
        return;
    }

    // ===== Send Email =====

    emailjs.send("YOUR_SERVICE_ID","YOUR_TEMPLATE_ID",{
        from_name: name,
        from_email: email,
        subject: subject,
        message: message
    })
    .then(function(){

        msgBox.css("color","green")
              .text("Message sent successfully!");

        $("#contactForm")[0].reset();
    },
    function(){
        msgBox.css("color","red")
              .text("Failed to send message!");
    });

});
</script>
