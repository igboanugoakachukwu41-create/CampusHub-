
const SUPABASE_URL = "https://yhhgegfktrkctcrjwzty.supabase.co";

const SUPABASE_KEY = "sb_publishable_mLK5TUIJgFyp06y_a_Pw9Q_NBR2M1kI";

const { createClient } = window.supabase;

const campusHubDB = createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);

window.campusHubDB = campusHubDB;

console.log("CampusHub Supabase initialized!");
