document.querySelectorAll('.fx-ruler').forEach(r=>{const i=r.querySelector('input'),o=r.querySelector('output');
const set=()=>{r.style.setProperty('--v',i.value);o.textContent='$'+i.value};i.addEventListener('input',set);set()})
