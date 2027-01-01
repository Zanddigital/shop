
const paymentModal=document.getElementById("paymentModal");
const transferModal=document.getElementById("transferDetails");
const openPaymentMethods=()=>{transferModal.hidden=true;paymentModal.hidden=false;};
document.getElementById("cartCheckoutButton").addEventListener("click",openPaymentMethods);
document.getElementById("paymentClose").addEventListener("click",()=>{paymentModal.hidden=true;});
document.getElementById("openTransferDetails").addEventListener("click",()=>{paymentModal.hidden=true;transferModal.hidden=false;});
document.getElementById("transferClose").addEventListener("click",()=>{transferModal.hidden=true;});
document.getElementById("backToPaymentMethods").addEventListener("click",openPaymentMethods);
document.getElementById("goToPaymentSubmission").addEventListener("click",()=>{transferModal.hidden=true;paymentModal.hidden=true;document.getElementById("cartModal").hidden=true;window.dispatchEvent(new CustomEvent("zand:open-payments"));});
paymentModal.addEventListener("click",e=>{if(e.target===paymentModal)paymentModal.hidden=true;});
transferModal.addEventListener("click",e=>{if(e.target===transferModal)transferModal.hidden=true;});
document.addEventListener("keydown",e=>{if(e.key==="Escape"){if(!transferModal.hidden)transferModal.hidden=true;else if(!paymentModal.hidden)paymentModal.hidden=true;}});
document.addEventListener("click",e=>{const b=e.target.closest("[data-copy-payment]");if(b){navigator.clipboard?.writeText(b.dataset.copyPayment);b.textContent="کپی شد";}});
