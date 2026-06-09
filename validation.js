$(document).on("pageinit", "#main-page", function() {
    
    $("#registrationForm").on("submit", function(event) {
        // Menghentikan tindakan hantar (submit) laluan asal borang
        event.preventDefault();
        
        // Mengambil dan menukar nilai input umur kepada nombor bulat
        var age = parseInt($("#age").val());
        var message = "";

        // Validasi sekiranya ruangan umur tidak diisi dengan betul
        if (isNaN(age)) {
            message = "Please enter your real age.";
        }
        else if (age < 13) {
            message = "Participant is not eligible to register for the event.";
        } 
        else if (age >= 13 && age <= 17) {
            message = "Participant must be accompanied by a parent or guardian.";
        } 
        else if (age >= 18 && age <= 40) {
            message = "Participant is eligible to participate in all event activities.";
        } 
        else if (age >= 41 && age <= 60) {
            message = "Participant is eligible to participate but is advised to choose suitable activities.";
        } 
        else if (age > 60) {
            message = "Participant is welcome to join the event but is advised to participate in light activities only.";
        }

        $("#popup-message").text(message);
        
        $.mobile.changePage("#popup-dialog", { transition: "pop", role: "dialog" });
    });
});