document.getElementById("locked-file").addEventListener("click", function (event) {
    event.preventDefault();
    const password = prompt("ENTER DECRYPTION KEY:");

    if (password === "1999") {
        window.location.href = "files/secret-ending.html";
    } else if (password !== null) {
        alert("ACCESS DENIED: INVALID KEY.");
    }
});