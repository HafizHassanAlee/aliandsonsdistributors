const PHONE='0336 7435566',TEL='tel:+923367435566',WA='https://wa.me/923367435566';
const NAV=[['index.html','Home'],['about.html','About Us'],['products.html','Our Products'],['brands.html','Our Brands'],['distribution.html','Distribution'],['contact.html','Contact Us']];
const here=location.pathname.split('/').pop()||'index.html';
const logo=`<a href="index.html" class="logo"><img src="images/company-logo.png" alt="" onerror="this.remove()"><span>Ali and Sons<small>Distributions</small></span></a>`;
document.getElementById('top').innerHTML=`<div class="wrap nav">${logo}<nav class="links" id="links" aria-label="Main">${NAV.map(([h,l])=>`<a href="${h}" class="${h===here?'on':''}">${l}</a>`).join('')}</nav>
<a href="contact.html" class="btn navcta">Get in Touch</a><button class="burger" aria-label="Toggle menu" aria-expanded="false">&#9776;</button></div>`;
document.querySelector('.burger').onclick=e=>{const o=document.getElementById('links').classList.toggle('open');e.target.setAttribute('aria-expanded',o)};
document.getElementById('foot').innerHTML=`<div class="wrap foot"><div>${logo}<p style="margin-top:14px;max-width:280px">Food distribution and wholesale supply from Lahore. Distributor of PURE ZAFARANI premium Basmati rice.</p></div>
<div><b>Explore</b>${NAV.slice(1).map(([h,l])=>`<a href="${h}">${l}</a>`).join('')}</div>
<div><b>Contact</b><p>Johar Town, Lahore, Pakistan</p><a href="${TEL}">${PHONE}</a><a href="${WA}" target="_blank" rel="noopener">WhatsApp us</a></div></div>
<p class="copy">© ${new Date().getFullYear()} Ali and Sons Distributions. All rights reserved.</p>`;
// Image placeholders: <div class="ph" data-img="file.jpg" data-label="Label"></div>
document.querySelectorAll('.ph').forEach(p=>{const f=p.dataset.img,l=p.dataset.label,i=new Image();i.alt=l;i.loading='lazy';
 i.onerror=()=>{p.innerHTML=`<div class="lbl"><b>${l}</b><span>images/${f}</span></div>`};i.src='images/'+f;p.appendChild(i)});
// Contact form: no backend, so it opens WhatsApp with the message filled in.
const form=document.getElementById('cform');if(form)form.onsubmit=e=>{e.preventDefault();const d=new FormData(form);
 const t=`Name: ${d.get('name')}\nPhone: ${d.get('phone')}\nEmail: ${d.get('email')}\n\n${d.get('message')}`;window.open(WA+'?text='+encodeURIComponent(t),'_blank','noopener')};
