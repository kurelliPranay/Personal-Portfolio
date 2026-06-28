const API_URL = "http://localhost:5000/api/projects";

// Fetch Projects
async function fetchProjects() {
  try {
    const response = await fetch(API_URL);
    const projects = await response.json();

    const projectList = document.getElementById("project-list");

    projectList.innerHTML = "";

    projects.forEach(project => {
      const card = document.createElement("div");
      card.className = "project-card";

      card.innerHTML = `
        <h3>${project.title}</h3>
        <p>${project.description}</p>
        <a href="${project.github}" target="_blank">GitHub</a>
      `;

      projectList.appendChild(card);
    });
  } catch (error) {
    console.log(error);
  }
}

// Load projects
fetchProjects();


// Contact Form
const contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const message = document.getElementById("message").value;

  try {
    const response = await fetch(
      "http://localhost:5000/api/contact",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name,
          email,
          message
        })
      }
    );

    const data = await response.json();

    document.getElementById("status").innerText =
      data.message;

    contactForm.reset();
  } catch (error) {
    document.getElementById("status").innerText =
      "Failed to send message";
  }
});