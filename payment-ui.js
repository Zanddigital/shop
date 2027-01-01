
document.getElementById("cartCheckoutButton").addEventListener("click",()=>{document.getElementById("paymentModal").hidden=false;});
document.getElementById("paymentClose").addEventListener("click",()=>{document.getElementById("paymentModal").hidden=true;});
document.getElementById("openTransferDetails").addEventListener("click",()=>{document.getElementById("transferDetails").hidden=false;});
document.getElementById("goToPaymentSubmission").addEventListener("click",()=>{document.getElementById("paymentModal").hidden=true;document.getElementById("cartModal").hidden=true;window.dispatchEvent(new CustomEvent("zand:open-payments"));});
document.getElementById("paymentModal").addEventListener("click",e=>{if(e.target.id==="paymentModal")e.currentTarget.hidden=true;});
document.addEventListener("click",e=>{const b=e.target.closest("[data-copy-payment]");if(b){navigator.clipboard?.writeText(b.dataset.copyPayment);b.textContent="کپی شد";}});
