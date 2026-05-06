document.addEventListener("DOMContentLoaded", () => {
  const browserInfo = {
    os: navigator.platform,
    browser: navigator.userAgent,
    screen: `${window.screen.width}x${window.screen.height}`,
    language: navigator.language,
  };

  localStorage.setItem("user_env_data", JSON.stringify(browserInfo));

  const storageDiv = document.getElementById("storage-info");
  if (storageDiv) {
    const data = JSON.parse(localStorage.getItem("user_env_data"));
    storageDiv.innerHTML = `Система: ${data.os} | Мова: ${data.language} | Роздільна здатність: ${data.screen}`;
  }

  const commentsContainer = document.getElementById("comments-container");
  if (commentsContainer) {
    fetch("https://jsonplaceholder.typicode.com/posts/10/comments")
      .then((response) => response.json())
      .then((comments) => {
        commentsContainer.innerHTML = "";
        comments.forEach((comment) => {
          const commentBox = document.createElement("div");
          commentBox.className = "project-item comment-card";
          commentBox.innerHTML = `
                        <h4>${comment.name}</h4>
                        <small>${comment.email}</small>
                        <p class="comment-body">"${comment.body}"</p>
                    `;
          commentsContainer.appendChild(commentBox);
        });
      })
      .catch(() => {
        commentsContainer.textContent = "Не вдалося завантажити відгуки.";
      });
  }

  const modal = document.getElementById("contact-modal");
  const closeBtn = document.querySelector(".close-button");

  setTimeout(() => {
    if (modal) modal.style.display = "block";
  }, 60000);

  if (closeBtn) {
    closeBtn.onclick = () => (modal.style.display = "none");
  }

  window.onclick = (e) => {
    if (e.target == modal) modal.style.display = "none";
  };

  const themeBtn = document.getElementById("theme-toggle");
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      document.body.classList.toggle("dark-mode");
    });
  }

  const feedbackForm = document.getElementById("feedback-form");
  if (feedbackForm) {
    feedbackForm.addEventListener("submit", async (e) => {
      e.preventDefault();

      const payload = {
        name: feedbackForm.querySelector('[name="name"]').value,
        email: feedbackForm.querySelector('[name="email"]').value,
        subject: feedbackForm.querySelector('[name="subject"]').value,
        message: feedbackForm.querySelector('[name="message"]').value,
      };

      try {
        const response = await fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });

        const result = await response.json();

        if (response.ok) {
          alert("Відправлено успішно!");
          feedbackForm.reset();
          modal.style.display = "none";
        } else {
          alert("Помилка: " + (result.message || "Некоректні дані"));
        }
      } catch (err) {
        alert("Сервер недоступний.");
      }
    });
  }

  const hour = new Date().getHours();
  if (hour >= 21 || hour < 7) {
    document.body.classList.add("dark-mode");
  }
});
