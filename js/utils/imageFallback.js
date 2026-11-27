const IMAGENES_MEDICAS = {
  traumatologia: "https://images.pexels.com/photos/7089401/pexels-photo-7089401.jpeg?auto=compress&cs=tinysrgb&w=800",
  pediatria: "https://images.pexels.com/photos/7089020/pexels-photo-7089020.jpeg?auto=compress&cs=tinysrgb&w=800",
  general: "https://images.pexels.com/photos/4021775/pexels-photo-4021775.jpeg?auto=compress&cs=tinysrgb&w=800",
  laboratorio: "https://images.pexels.com/photos/3735709/pexels-photo-3735709.jpeg?auto=compress&cs=tinysrgb&w=800",
  chequeo: "https://images.pexels.com/photos/4386466/pexels-photo-4386466.jpeg?auto=compress&cs=tinysrgb&w=800",
  lipidico: "https://images.pexels.com/photos/3825586/pexels-photo-3825586.jpeg?auto=compress&cs=tinysrgb&w=800",
  medico: "https://images.pexels.com/photos/5452293/pexels-photo-5452293.jpeg?auto=compress&cs=tinysrgb&w=800",
  default: "https://images.pexels.com/photos/263402/pexels-photo-263402.jpeg?auto=compress&cs=tinysrgb&w=800"
};

document.addEventListener("error", (event) => {
  const img = event.target;
  if (img.tagName !== "IMG" || img.dataset.fallbackApplied) return;

  img.dataset.fallbackApplied = "true";
  const texto = `${img.src} ${img.alt}`.toLowerCase();
  const clave = Object.keys(IMAGENES_MEDICAS).find((k) => k !== "default" && texto.includes(k));
  img.src = IMAGENES_MEDICAS[clave || "default"];
}, true);