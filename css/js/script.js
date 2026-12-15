
document.addEventListener("DOMContentLoaded", () => {
    const currentPage = window.location.pathname.split("/").pop();

    document.querySelectorAll("nav a").forEach(link => {
        const linkPage = link.getAttribute("href");

        if (linkPage === currentPage) {
            link.classList.add("active");
        }
    });
});

function renderRequests() {
    const container = document.getElementById("requestsList");

    const profile = JSON.parse(
        localStorage.getItem("zavyalovaProfile") || "null"
    );

    const allRequests = JSON.parse(
        localStorage.getItem("zavyalovaRequests") || "[]"
    );

    if (!profile || !profile.email) {
        container.innerHTML = `
            <p style="color:#a8b0a7">
                Заповніть заявку на навчання, щоб побачити її тут.
            </p>`;
        return;
    }

    const requests = allRequests.filter(request =>
        request.email.toLowerCase() === profile.email.toLowerCase()
    );

    if (requests.length === 0) {
        container.innerHTML = `
            <p style="color:#a8b0a7">
                У вас поки немає заявок на навчання.
            </p>`;
        return;
    }

    container.innerHTML = requests.map(request => `
        <div style="
            padding:18px 0;
            border-bottom:1px solid rgba(255,255,255,.08);
        ">
            <div style="
                display:flex;
                justify-content:space-between;
                gap:12px;
                flex-wrap:wrap;
            ">
                <h3 style="font-size:15px">
                    ${escapeHTML(request.course)}
                </h3>

                <span style="color:#d8bd82;font-size:12px">
                    ● ${escapeHTML(request.status)}
                </span>
            </div>

            <p style="color:#a8b0a7;font-size:12px;margin-top:9px">
                Ім'я: ${escapeHTML(request.name)}
            </p>

            <p style="color:#a8b0a7;font-size:12px;margin-top:5px">
                Телефон: ${escapeHTML(request.phone)}
            </p>

            <p style="color:#a8b0a7;font-size:12px;margin-top:5px">
                Дата заявки: ${escapeHTML(request.date)}
            </p>
        </div>
    `).join("");
}

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);
}

renderRequests();
