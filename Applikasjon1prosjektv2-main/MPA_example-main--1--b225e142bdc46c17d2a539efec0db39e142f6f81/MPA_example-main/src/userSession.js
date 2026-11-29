(() => {
    const groupKey = "HKFUMM51";
    const sessionKey = "userSession";
    const tokenKey = "userToken";

    function renderUserStatus() {
        let user = null;

        try {
            user = JSON.parse(sessionStorage.getItem(sessionKey));
        } catch (error) {
            console.error("Could not read the saved user session.", error);
            sessionStorage.removeItem(sessionKey);
            sessionStorage.removeItem(tokenKey);
        }

        const previousStatus = document.getElementById("userStatus");
        if (previousStatus) {
            previousStatus.remove();
        }

        const status = document.createElement("div");
        status.id = "userStatus";
        Object.assign(status.style, {
            position: "fixed",
            top: "12px",
            right: "12px",
            zIndex: "1000",
            display: "flex",
            alignItems: "center",
            gap: "8px",
            padding: "8px",
            backgroundColor: "white",
            border: "1px solid #999",
            borderRadius: "6px"
        });

        if (user?.thumb) {
            const image = document.createElement("img");
            image.src = `https://sukkergris.onrender.com/images/${groupKey}/users/${encodeURIComponent(user.thumb)}`;
            image.alt = user.full_name ? `${user.full_name}'s profile picture` : "Profile picture";
            Object.assign(image.style, {
                width: "40px",
                height: "40px",
                borderRadius: "50%",
                objectFit: "cover"
            });
            const pictureLink = document.createElement("a");
            pictureLink.href = "userSettings.html";
            pictureLink.setAttribute("aria-label", "Open user settings");
            pictureLink.appendChild(image);
            status.appendChild(pictureLink);

            const label = document.createElement("span");
            label.textContent = user.full_name || user.username || "Signed in";
            status.appendChild(label);

            const logoutButton = document.createElement("button");
            logoutButton.type = "button";
            logoutButton.textContent = "Log out";
            logoutButton.addEventListener("click", () => {
                sessionStorage.removeItem(sessionKey);
                sessionStorage.removeItem(tokenKey);
                localStorage.removeItem(sessionKey);
                localStorage.removeItem(tokenKey);
                window.location.href = "login.html";
            });
            status.appendChild(logoutButton);
        } else {
            if (window.location.pathname.toLowerCase().endsWith("/login.html")) {
                return;
            }

            const loginLink = document.createElement("a");
            loginLink.href = "login.html";
            loginLink.textContent = "Login";
            status.appendChild(loginLink);
        }

        document.body.appendChild(status);
    }

    renderUserStatus();
})();
