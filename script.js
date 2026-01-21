.const SUPABASE_URL = "COLE_AQUI_SEU_SUPABASE_URL";
const SUPABASE_KEY = "COLE_AQUI_SUA_ANON_KEY";

const supabase = supabase.createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);

const loginBtn = document.getElementById("loginBtn");
const userInfo = document.getElementById("userInfo");

loginBtn.addEventListener("click", async () => {
  const { error } = await supabase.auth.signInWithOAuth({
    provider: "google"
  });

  if (error) {
    alert("Erro ao logar");
  }
});

supabase.auth.onAuthStateChange((event, session) => {
  if (session) {
    userInfo.innerHTML = `
      <p>Logado como: ${session.user.email}</p>
      <button id="logoutBtn">Sair</button>
    `;

    document.getElementById("logoutBtn").onclick = async () => {
      await supabase.auth.signOut();
      location.reload();
    };
  }
});
