const API_BASE_URL = "http://localhost:3000/api/students";
const studentList = document.getElementById("student-record");
const filterBtns = document.querySelectorAll(".filters > .wrapper > button");

// Filter should be "all" | "active" | "inactive"
async function getStudents(filter = "all") {
  const res = await fetch(`${API_BASE_URL}/${filter === "all" ? "" : filter}`);
  if (!res.ok) {
    return alert("Api Error");
  }

  return await res.json();
}

async function getStudentCount() {
  const res = await fetch(API_BASE_URL + "/count");
  if (!res.ok) {
    return alert("Api Error");
  }

  return await res.json();
}

async function showStudents(data) {
  studentList.replaceChildren();

  (await data).forEach((s) => {
    const tr = document.createElement("tr");

    for (const key in s) {
      const td = document.createElement("td");
      td.textContent = s[key];
      tr.append(td);
    }

    studentList.append(tr);
  });
}

document.getElementById("load-students").addEventListener("click", () => {
  try {
    const data = getStudents();
    showStudents(data);
    filterBtns.forEach((btn) => btn.classList.remove("active"));

    // Get count from api
    getStudentCount()
      .then((data) => {
        document.getElementById("student-count").innerText = data.total_count;
      })
      .catch((e) => {
        // if count endpoint error fallback to data lenght from /students endpoint
        document.getElementById("student-count").innerText = data.length;
      });
  } catch (error) {
    console.log(error);
  }
});

filterBtns.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    filterBtns.forEach((btn) => btn.classList.remove("active"));
    e.target.classList.add("active");

    const data = getStudents(e.target.dataset.filterStatus);
    showStudents(data);
  });
});
