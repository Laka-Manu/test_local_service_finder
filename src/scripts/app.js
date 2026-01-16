function loadServices() {
    const services = [
        "Electrician",
        "Plumber",
        "Carpenter",
        "Internet Repair"
    ];

    const list = document.getElementById("serviceList");
    list.innerHTML = "";

    services.forEach(service => {
        const li = document.createElement("li");
        li.textContent = service;
        list.appendChild(li);
    });
}
