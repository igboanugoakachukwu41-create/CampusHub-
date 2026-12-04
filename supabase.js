
const SUPABASE_URL = "YOUR_PROJECT_URL";
const SUPABASE_KEY = "YOUR_PUBLISHABLE_KEY";

const { createClient } = window.supabase;

const campusHubDB = createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);

window.campusHubDB = campusHubDB;
