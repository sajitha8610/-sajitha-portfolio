
document.addEventListener("DOMContentLoaded", () => {
    console.log("Portfolio Loaded Successfully");
});
function sendMessage() {
    fetch("http://localhost:3000/api/contact", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            name: "Sajitha",
            message: "Hello backend"
        })
    })
    .then(res => res.json())
    .then(data => {
        console.log(data.message);
    });
}