const API_BASE_URL = "http://localhost:3000/api/students";

// Filter should be "all" | "active" | "inactive"
async function getStudents(filter = "all") {
  const res = await fetch(API_BASE_URL + filter === "all" ? "" : `/${filter}`);
  if (!res.ok) {
    alert("Api Error");
  }

  return await res.json();
}

document.getElementById("load-students").addEventListener("click", () => {
    
});
