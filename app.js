
function aplicarLinks(){
  if(typeof RH250_CONFIG === "undefined") return;
  document.querySelectorAll("[data-link='kobo']").forEach(a => a.href = RH250_CONFIG.formularioKobo);
  document.querySelectorAll("[data-link='sheet']").forEach(a => a.href = RH250_CONFIG.matrizSeguimiento);
  document.querySelectorAll("[data-link='drive']").forEach(a => a.href = RH250_CONFIG.carpetaDrive);
  document.querySelectorAll("[data-link='github']").forEach(a => a.href = RH250_CONFIG.repositorioGithub);
  document.querySelectorAll("[data-link='whatsapp']").forEach(a => a.href = RH250_CONFIG.contactoWhatsapp);
}
document.addEventListener("DOMContentLoaded", aplicarLinks);
