// Extra 7: Trocar imagem ao clicar
function trocarImagem(img) {
if (img.src.includes("150")) {
img.src = "https://via.placeholder.com/150/00FF00";
} else {
img.src = "https://via.placeholder.com/150";
}
}