const SUPABASE_URL = "https://oprtnaprqhfzqdxerfgv.supabase.co";
const SUPABASE_ANON_KEY =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9wcnRuYXBycWhmenFkeGVyZmd2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTk4NTcyMTEsImV4cCI6MjA3NTQzMzIxMX0.2sRnJISDCrnPj758VzwRPxKauhfcCooeeRkuGk1W9Eo";

const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

const searchBtn = document.getElementById("search");
const navBar = document.getElementById("navbar");

// searchBtn.addEventListener("click", (e) => {
//   e.preventDefault();
//   console.log("clicked Me");
// });
// login Bar

const loginBar = document.getElementById("loginBar");
const loginBtn = document.getElementById("loginBtn");
const logoutBtn = document.getElementById("logout");
const signBtn = document.getElementById("signBtn");
const inputEmail = document.getElementById("email");
const inputPassword = document.getElementById("password");

signBtn.addEventListener("click", async (e) => {
  e.preventDefault();
  const { data, error } = await supabase.auth.signUp({
    email: inputEmail.value,
    password: inputPassword.value,
  });
  if (error) return alert(error.message);
  alert("Please check your email to verify.");

  console.log(data);

  inputEmail.value = "";
  inputPassword.value = "";
});

loginBtn.addEventListener("click", async () => {
  console.log("clicked Me");

  const { data, error } = await supabase.auth.signInWithPassword({
    email: inputEmail.value,
    password: inputPassword.value,
  });

  if (error) return alert(error.message);

  alert("Enter Website");

  loginBar.classList.add("hidden");
  navBar.classList.remove("hidden");
});

logoutBtn.addEventListener("click", async () => {
  await supabase.auth.signOut();

  loginBar.classList.remove("hidden");
  navBar.classList.add("hidden");
});
