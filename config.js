// Configuração do Theos — projeto Supabase "Orvix"
// A chave anon é pública por natureza (pode ficar no front).
// A chave da Claude e a service_role NUNCA ficam aqui — só como secrets da Edge Function.
window.THEOS_CONFIG = {
  SUPABASE_URL: "https://fqospbltqnojyjzbvyft.supabase.co",
  SUPABASE_ANON_KEY: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZxb3NwYmx0cW5vanlqemJ2eWZ0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODEwMTU5MjQsImV4cCI6MjA5NjU5MTkyNH0.UPGDMXhaGh_DTl4ACGmOjaPXZAstNt9pjvOANUol93Q",
  FUNCTION: "theos-pesquisar"
};
