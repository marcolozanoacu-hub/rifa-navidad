import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm";

const statusEl = document.querySelector("[data-connection]");

function show(message, ok) {
  statusEl.textContent = message;
  statusEl.dataset.state = ok ? "ok" : "error";
}

const url = window.SUPABASE_URL;
const key = window.SUPABASE_PUBLISHABLE_KEY;

if (!url || !key) {
  show("Falta la dirección o la llave pública del proyecto.", false);
} else {
  const supabase = createClient(url, key);

  try {
    const response = await fetch(`${url}/auth/v1/health`, {
      headers: { apikey: key },
    });

    if (!response.ok) {
      show("Supabase respondió, pero no aceptó la llave pública.", false);
    } else {
      // Keep the client ready for the pages that will read raffle data.
      window.supabaseClient = supabase;
      show("Conectado a tu proyecto de Supabase.", true);
    }
  } catch (error) {
    show(`No pude conectar con Supabase: ${error.message}`, false);
  }
}
