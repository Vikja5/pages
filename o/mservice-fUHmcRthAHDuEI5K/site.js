const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
// меню
$("#burger").onclick=()=>$("#nav").classList.toggle("open");
// форма-заглушка
const modal=$("#modal"),form=$("#form");
document.addEventListener("click",ev=>{
  const o=ev.target.closest("[data-open]");
  if(o){ev.preventDefault();form.reset();$("#ferr").hidden=true;$("#fok").hidden=true;
    const car=o.dataset.car||"";$("#fcar").value=car.startsWith("Заказ:")?"":car;
    $("#mtitle").textContent=car.startsWith("Заказ:")?"Заказ товара":"Заявка на установку ГБО";
    $("#msub").textContent=car.startsWith("Заказ:")?car.slice(7)+" — уточним наличие и доставку.":"Перезвоним, подберём комплект и назовём точную цену.";
    modal.hidden=false;return}
  if(ev.target.closest("[data-close]")||ev.target===modal)modal.hidden=true;
});
document.addEventListener("keydown",e=>{if(e.key==="Escape")modal.hidden=true});
form.onsubmit=e=>{e.preventDefault();const p=form.p.value.replace(/\D/g,"");
  if(p.length<10){$("#ferr").hidden=false;return}$("#ferr").hidden=true;$("#fok").hidden=false};
// калькулятор
if($("#calc")){const f=()=>{const km=+$("#km").value,l=+$("#ls").value,pb=+$("#pb").value,pg=+$("#pg").value;
  const m=km/100*l*(pb-pg*1.2),nf=v=>Math.round(v).toLocaleString("ru-RU")+" ₽";
  if(!(m>0)){$("#rm").textContent=$("#ry").textContent=$("#rp").textContent="—";return}
  $("#rm").textContent=nf(m);$("#ry").textContent=nf(m*12);
  const mo=67000/m;$("#rp").textContent=mo<1?"меньше месяца":Math.ceil(mo)+" мес."};
  $$("#calc input").forEach(i=>i.oninput=f);f()}
// поиск модели
if($("#q")){$("#q").oninput=e=>{const q=e.target.value.trim().toLowerCase();let n=0;
  $$("#ptable tbody tr").forEach(r=>{const s=r.cells[0].textContent.toLowerCase().includes(q);r.hidden=!s;n+=s});$("#none").hidden=n>0}}
// вкладки магазина
$$("[data-tab]").forEach(b=>b.onclick=()=>{$$("[data-tab]").forEach(x=>x.classList.toggle("on",x===b));
  $$("[data-pane]").forEach(p=>p.hidden=p.dataset.pane!==b.dataset.tab)});
$$("[data-sub]").forEach(b=>b.onclick=()=>{$$("[data-sub]").forEach(x=>x.classList.toggle("on",x===b));
  $$("[data-subpane]").forEach(p=>p.hidden=p.dataset.subpane!==b.dataset.sub)});
// фильтр работ
$$("[data-flt]").forEach(b=>b.onclick=()=>{$$("[data-flt]").forEach(x=>x.classList.toggle("on",x===b));
  $$(".wcase").forEach(c=>c.hidden=b.dataset.flt!=="all"&&c.dataset.cat!==b.dataset.flt)});
