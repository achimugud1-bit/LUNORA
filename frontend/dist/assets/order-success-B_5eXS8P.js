import{b as f,c as h,h as g,f as a,d as y,e as $,s as b,a as n}from"./format-BAkONBBH.js";const l="fashionhub-last-order",o=document.querySelector("#order-message"),i=document.querySelector("#order-details");async function N(){const t=new URLSearchParams(window.location.search).get("id");if(t)try{const e=await f.orders.get(t);if(e!=null&&e.id)return h(e),sessionStorage.setItem(l,JSON.stringify(e)),e}catch(e){console.warn("Could not re-read the order from the API:",e)}const s=S(sessionStorage.getItem(l));if(s!=null&&s.id)return s;if(t){const e=g(t);if(e)return e}return null}function S(t){if(!t)return null;try{return JSON.parse(t)}catch{return null}}function v(t){switch(t){case"pending_payment":return"Awaiting payment";case"paid":return"Paid";case"shipped":return"Shipped";case"delivered":return"Delivered";case"cancelled":return"Cancelled";case"refunded":return"Refunded";default:return t}}function w(t){if(!t)return"";const s=new Date(t.includes("T")?t:`${t.replace(" ","T")}Z`);return Number.isNaN(s.getTime())?t:s.toLocaleString()}function L(t){var e,d,c;if(o&&(o.textContent=`Order ${t.id} · ${w(t.date)}`),!i)return;if(!((e=t.items)!=null&&e.length)){i.innerHTML="<p>Your order contains no items.</p>";return}const s=Number(t.shipping)===0?"Free":a(Number(t.shipping));i.innerHTML=`
    <h3>Items</h3>
    <ul class="order-list">
      ${t.items.map(r=>{const u=y([r.size,r.color]),m=$(r.name);return`
        <li class="order-list-item">
          <img src="${b(r.image,"")}" alt="${m}" loading="lazy" decoding="async" />
          <div>
            <strong>${n(r.name)}</strong>
            ${u?`<span>${n(u)}</span>`:""}
            <span>${n(r.quantity)} × ${a(Number(r.price))}</span>
          </div>
          <span class="order-line-total">${a(Number(r.price)*Number(r.quantity))}</span>
        </li>`}).join("")}
    </ul>

    <dl class="order-totals">
      <div><dt>Subtotal</dt><dd>${a(Number(t.subtotal))}</dd></div>
      <div><dt>Shipping</dt><dd>${n(s)}</dd></div>
      <div><dt>Tax</dt><dd>${a(Number(t.tax))}</dd></div>
      <div class="grand"><dt>Total</dt><dd>${a(Number(t.total))}</dd></div>
    </dl>

    ${(d=t.customer)!=null&&d.address?`<h3>Shipping to</h3>
           <address class="order-address">
             ${n(t.customer.firstName)} ${n(t.customer.lastName)}<br />
             ${n(t.customer.address)}<br />
             ${n(t.customer.city)} ${n(t.customer.postalCode)}<br />
             ${n(t.customer.country)}
           </address>`:""}

    ${(c=t.payment)!=null&&c.last4?`<p class="order-payment">Paid with a card ending in <strong>${n(t.payment.last4)}</strong>${t.payment.provider?` · ${n(t.payment.provider)}`:""}</p>`:""}

    <p class="order-status">Status: <strong>${n(v(t.status))}</strong></p>
    ${t.status==="pending_payment"?`<p class="order-unpaid" role="note">
             This order is still awaiting payment.
             <a href="checkout.html">Return to checkout</a> to complete it.
           </p>`:""}
  `}function T(){o&&(o.textContent="No recent order found."),i&&(i.innerHTML=`
      <p>We couldn’t find an order to show. If you just checked out, your confirmation is on its
      way to your inbox.</p>
      <p><a class="btn btn-light" href="shop.html">Return to the shop</a></p>`)}async function p(){const t=await N();if(!t){T();return}L(t)}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",()=>void p()):p();
