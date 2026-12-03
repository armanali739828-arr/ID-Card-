
function generateCard() {

    // Get form values
    let name = document.getElementById("name").value;
    let father = document.getElementById("father").value;
    let college = document.getElementById("college").value;
    let course = document.getElementById("course").value;
    let roll = document.getElementById("roll").value;
    let phone = document.getElementById("phone").value;

    // Display details on ID card
    document.getElementById("pName").innerText =
        name || "Student Name";

    document.getElementById("pFather").innerText =
        father || "Father Name";

    document.getElementById("pCollege").innerText =
        college || "Your College Name";

    document.getElementById("pCourse").innerText =
        course || "B.Tech CSE";

    document.getElementById("pRoll").innerText =
        roll || "000000";

    document.getElementById("pPhone").innerText =
        phone || "0000000000";

    alert("ID Card Generated Successfully!");
}

// Upload student photo
document.getElementById("photo").addEventListener(
    "change",
    function() {

        let file = this.files[0];

        if (file && file.type.startsWith("image/")) {

            let reader = new FileReader();

            reader.onload = function(e) {

                document.getElementById("pPhoto").src =
                    e.target.result;

            };

            reader.readAsDataURL(file);
        }
    }
);

// Print ID Card
function printCard() {

    window.print();

}
