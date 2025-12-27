function showSection(id){
['about','portfolio','book','contact'].forEach(s=>document.getElementById(s).classList.add('hidden'));
document.getElementById(id).classList.remove('hidden');
}
function sendToWhatsApp(e){
e.preventDefault();
window.open('https://wa.me/2348142096144','_blank');
}
