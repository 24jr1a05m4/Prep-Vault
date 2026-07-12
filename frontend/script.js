async function loadCourses() {
    try {
        const response = await fetch("http://localhost:3000/apis/courses");
        const courses = await response.json();

        const courseContainer = document.getElementById("courses");

        courseContainer.innerHTML = "";

        courses.forEach(course => {
            const card = document.createElement("div");
            card.className = "course-card";

            card.innerHTML = `
                <h3>${course.name}</h3>
                <p><strong>Level:</strong> ${course.level}</p>
            `;

            courseContainer.appendChild(card);
        });

    } catch (error) {
        console.error("Error:", error);
    }
}

loadCourses();