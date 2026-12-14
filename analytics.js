// Set your GA4 measurement ID below. No tracking is enabled until configured.
const SSBA_GA4_ID = '';
if (/^G-[A-Z0-9]+$/.test(SSBA_GA4_ID)) {
 window.dataLayer = window.dataLayer || [];
 function gtag(){window.dataLayer.push(arguments);}
 const tag=document.createElement('script');tag.async=true;tag.src='https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(SSBA_GA4_ID);document.head.appendChild(tag);
 gtag('js',new Date());gtag('config',SSBA_GA4_ID);
 document.addEventListener('click',e=>{const a=e.target.closest('a[href]');if(!a)return;const h=a.getAttribute('href');const method=h.startsWith('tel:')?'phone':h.startsWith('mailto:')?'email':h.startsWith('https://wa.me/')?'whatsapp':null;if(method)gtag('event','contact_click',{method});});
 document.getElementById('enquiry-form')?.addEventListener('submit',()=>gtag('event','enquiry_prepare'));
}
