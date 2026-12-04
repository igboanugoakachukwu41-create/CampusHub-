
const ADMIN_UID = "46b7e1fe-4cad-4eac-b3c8-536ec702afd2";

const message = document.getElementById("dashboardMessage");
const logoutBtn = document.getElementById("logoutBtn");

async function protectDashboard() {
  const { data, error } =
    await window.campusHubDB.auth.getSession();

  if (error || !data.session) {
    window.location.href = "admin.html";
    return false;
  }

  if (data.session.user.id !== ADMIN_UID) {
    await window.campusHubDB.auth.signOut();
    window.location.href = "admin.html";
    return false;
  }

  return true;
}

async function getCount(table, elementId) {
  const { count, error } = await window.campusHubDB
    .from(table)
    .select("*", { count: "exact", head: true });

  if (error) {
    throw error;
  }

  document.getElementById(elementId).textContent = count ?? 0;
}

async function loadDashboard() {
  const isAdmin = await protectDashboard();

  if (!isAdmin) return;

  try {
    await Promise.all([
      getCount("courses", "courseCount"),
      getCount("resources", "resourceCount"),
      getCount("announcements", "announcementCount"),
      getCount("timetable", "timetableCount")
    ]);

  } catch (error) {
    message.textContent =
      "Could not load dashboard statistics: " + error.message;
  }
}

logoutBtn.addEventListener("click", async function() {
  const { error } = await window.campusHubDB.auth.signOut();

  if (error) {
    message.textContent = error.message;
    return;
  }

  window.location.href = "admin.html";
});

loadDashboard();
