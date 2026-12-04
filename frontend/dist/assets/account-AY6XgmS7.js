import{e as h,a as u,b as M,A as q,s as x,f as W}from"./format-BAkONBBH.js";import{o as j,b as R,i as Y,s as I,a as O,c as E,g as C,l as F,d as f,u as H,e as U,f as V,t as B,h as G,r as J,j as _}from"./bootstrap-JaefVx03.js";import{l as z,i as Z,a as L,g as K,c as Q}from"./render-D9-QIN_5.js";const s=document.querySelector("#account-root");let p="login";function X(){const e=p==="register";return`
    <section class="auth-panel">
      <p class="eyebrow">${e?"Create an account":"Welcome back"}</p>
      <h1>${e?"Join LUNORA":"Sign in"}</h1>
      <p class="auth-lede">
        ${e?"Save your favourites, track orders and check out faster.":"Sign in to see your orders and wishlist."}
      </p>

      <div class="auth-tabs" role="tablist" aria-label="Sign in or create an account">
        <button type="button" role="tab" data-auth-tab="login"
          aria-selected="${!e}" class="${e?"":"active"}">Sign in</button>
        <button type="button" role="tab" data-auth-tab="register"
          aria-selected="${e}" class="${e?"active":""}">Create account</button>
      </div>

      <form class="auth-form" data-auth-form novalidate>
        ${e?`<div class="form-grid">
                <label><span>First name</span>
                  <input type="text" name="firstName" id="firstName" autocomplete="given-name" placeholder="Jane" />
                </label>
                <label><span>Last name</span>
                  <input type="text" name="lastName" id="lastName" autocomplete="family-name" placeholder="Smith" />
                </label>
              </div>`:""}

        <label>
          <span>Email</span>
          <input type="email" name="email" id="email" autocomplete="email"
            placeholder="jane@example.com" required aria-required="true" />
        </label>

        <label>
          <span>Password</span>
          <input type="password" name="password" id="password"
            autocomplete="${e?"new-password":"current-password"}"
            placeholder="${e?"At least 8 characters":"Your password"}"
            required aria-required="true" ${e?'minlength="8"':""} />
          ${e?'<span class="field-hint">Minimum 8 characters.</span>':""}
        </label>

        <p class="form-error" data-form-error role="alert" hidden></p>

        <button type="submit" class="btn btn-primary auth-submit">
          ${e?"Create account":"Sign in"}
        </button>
      </form>

      <p class="auth-footnote">
        Guest checkout works too — signing in just keeps your cart and favourites in sync.
      </p>
    </section>
  `}function ee(){s==null||s.querySelectorAll("[data-auth-tab]").forEach(t=>{t.addEventListener("click",()=>{const r=t.dataset.authTab;r!==p&&(p=r,g())})});const e=s==null?void 0:s.querySelector("[data-auth-form]");e==null||e.addEventListener("submit",t=>void te(t,e))}async function te(e,t){e.preventDefault();const r=t.querySelector("[data-form-error]"),n=t.querySelector(".auth-submit"),i=new FormData(t),a=String(i.get("email")??"").trim(),o=String(i.get("password")??"");if(!r||!n)return;if(r.hidden=!0,!a||!o){b(r,"Enter your email and password.");return}if(p==="register"&&o.length<8){b(r,"Your password must be at least 8 characters.");return}n.disabled=!0;const l=n.textContent??"";n.textContent=p==="register"?"Creating…":"Signing in…";try{const d=p==="register"?await J({email:a,password:o,firstName:String(i.get("firstName")??"").trim()||void 0,lastName:String(i.get("lastName")??"").trim()||void 0}):await _(a,o);f(`Welcome${d.firstName?`, ${d.firstName}`:""}!`),g()}catch(d){n.disabled=!1,n.textContent=l,v(t,d)||b(r,S(d,"Sorry, that didn’t work. Please try again."))}}function b(e,t){e.textContent=t,e.hidden=!1}const ae={firstName:"First name",lastName:"Last name",email:"Email",password:"Password",currentPassword:"Current password",newPassword:"New password"};function v(e,t){var n,i;if(!(t instanceof q)||t.status!==400)return!1;const r=(i=(n=t.data)==null?void 0:n.errors)==null?void 0:i.fieldErrors;if(!r||Object.keys(r).length===0)return!1;for(const[a,o]of Object.entries(r)){const l=e.querySelector(`[name="${a}"]`),d=o==null?void 0:o[0];if(!l||!d)continue;const m=l.closest("label")??l.parentElement;let c=m==null?void 0:m.querySelector(".field-error");m&&!c&&(c=document.createElement("div"),c.className="field-error",c.setAttribute("role","alert"),m.appendChild(c)),c&&(c.textContent=`${ae[a]??a}: ${d==="Required"?"is required":d}`),l.classList.add("invalid"),l.setAttribute("aria-invalid","true")}return!0}function N(e){e.querySelectorAll(".field-error").forEach(t=>t.remove()),e.querySelectorAll(".invalid").forEach(t=>{t.classList.remove("invalid"),t.removeAttribute("aria-invalid")})}function S(e,t){var r,n,i;if(e instanceof q){if(e.status===401)return e.serverMessage??"Incorrect email or password.";if(e.status===409)return e.serverMessage??"That email is already registered.";if(e.status===400){const a=(n=(r=e.data)==null?void 0:r.errors)==null?void 0:n.fieldErrors;return(a?(i=Object.values(a)[0])==null?void 0:i[0]:void 0)??e.serverMessage??t}return e.serverMessage??t}return t}let w=[],y=!1;function se(e){const t=[e.firstName,e.lastName].filter(Boolean).join(" ")||"your account";return`
    <section class="account-header">
      <div>
        <p class="eyebrow">Your account</p>
        <h1>Hello, ${u(e.firstName||"there")}</h1>
        <p class="account-email">${u(e.email)}</p>
      </div>
      <button type="button" class="btn btn-light" data-sign-out>Sign out</button>
    </section>

    <nav class="account-nav" aria-label="Account sections">
      <a href="#details">Details</a>
      <a href="#orders">Orders</a>
      <a href="#wishlist">Wishlist</a>
      <a href="#password">Password</a>
    </nav>

    <section class="account-section" id="details">
      <h2>Your details</h2>
      <form class="account-form" data-profile-form novalidate>
        <div class="form-grid">
          <label><span>First name</span>
            <input type="text" name="firstName" value="${h(e.firstName??"")}"
              autocomplete="given-name" />
          </label>
          <label><span>Last name</span>
            <input type="text" name="lastName" value="${h(e.lastName??"")}"
              autocomplete="family-name" />
          </label>
        </div>
        <label><span>Email</span>
          <input type="email" value="${h(e.email)}" disabled
            aria-describedby="email-locked-hint" />
          <span class="field-hint" id="email-locked-hint">
            Your email address can’t be changed here.
          </span>
        </label>
        <p class="form-note">Signed up ${u(k(e.createdAt))} ·
          role: <strong>${u(e.role)}</strong></p>
        <button type="submit" class="btn btn-primary">Save details</button>
      </form>
    </section>

    <section class="account-section" id="orders">
      <h2>Order history</h2>
      <div data-orders>${y?A():'<p class="account-loading">Loading your orders…</p>'}</div>
    </section>

    <section class="account-section" id="wishlist">
      <h2>Wishlist</h2>
      <div data-wishlist>${P()}</div>
    </section>

    <section class="account-section" id="password">
      <h2>Change password</h2>
      <form class="account-form" data-password-form novalidate>
        <label><span>Current password</span>
          <input type="password" name="currentPassword" autocomplete="current-password" required />
        </label>
        <label><span>New password</span>
          <input type="password" name="newPassword" autocomplete="new-password"
            minlength="8" required />
          <span class="field-hint">Minimum 8 characters, and different from your current one.</span>
        </label>
        <p class="form-error" data-password-error role="alert" hidden></p>
        <button type="submit" class="btn btn-primary">Update password</button>
      </form>
    </section>

    <p class="account-signed-in-as">Signed in as ${u(t)}</p>
  `}function A(){return w.length?`
    <ul class="order-history">
      ${w.map(e=>{var r,n,i,a;const t=(n=(r=e.items)==null?void 0:r[0])==null?void 0:n.image;return`
        <li class="order-history-item">
          ${t?`<img src="${x(t,"")}" alt="" loading="lazy" decoding="async" />`:""}
          <div class="order-history-main">
            <a class="order-history-id" href="order-success.html?id=${encodeURIComponent(e.id)}">
              ${u(e.id)}
            </a>
            <span class="order-history-meta">
              ${u(k(e.date))} ·
              ${u(((i=e.items)==null?void 0:i.length)??0)} item${((a=e.items)==null?void 0:a.length)===1?"":"s"}
            </span>
            <span class="order-status-pill status-${h(e.status)}">
              ${u(re(e.status))}
            </span>
          </div>
          <div class="order-history-side">
            <strong>${W(Number(e.total))}</strong>
            <a href="order-success.html?id=${encodeURIComponent(e.id)}">View</a>
          </div>
        </li>`}).join("")}
    </ul>
  `:`<div class="empty-state">
      <p>You haven’t placed an order yet.</p>
      <a class="btn btn-light" href="shop.html">Start shopping</a>
    </div>`}function P(){return C().length?`
    <div class="wishlist-actions">
      <button type="button" class="btn btn-light" data-clear-wishlist>Clear wishlist</button>
    </div>
    <div class="product-grid wishlist-grid" data-wishlist-grid></div>
  `:`<div class="empty-state">
      <p>Nothing saved yet. Tap the heart on any product to keep it here.</p>
      <a class="btn btn-light" href="shop.html">Browse the shop</a>
    </div>`}function re(e){switch(e){case"pending_payment":return"Awaiting payment";case"paid":return"Paid";case"shipped":return"Shipped";case"delivered":return"Delivered";case"cancelled":return"Cancelled";case"refunded":return"Refunded";default:return e}}function k(e){if(!e)return"—";const t=new Date(e.includes("T")?e:`${e.replace(" ","T")}Z`);return Number.isNaN(t.getTime())?e:t.toLocaleDateString()}function D(){var r,n;(r=s==null?void 0:s.querySelector("[data-sign-out]"))==null||r.addEventListener("click",()=>{F(),f("You’ve been signed out."),g()});const e=s==null?void 0:s.querySelector("[data-profile-form]");e==null||e.addEventListener("submit",i=>{i.preventDefault();const a=e,o=new FormData(a),l=a.querySelector('button[type="submit"]');l&&(l.disabled=!0),N(a),H({firstName:String(o.get("firstName")??"").trim(),lastName:String(o.get("lastName")??"").trim()}).then(()=>{f("Your details were saved."),N(a)}).catch(d=>{v(a,d)||f(S(d,"Could not save your details."))}).finally(()=>{l&&(l.disabled=!1)})}),e==null||e.addEventListener("input",i=>{var o,l;const a=i.target;a.classList.contains("invalid")&&(a.classList.remove("invalid"),a.removeAttribute("aria-invalid"),(l=(o=a.closest("label")??a.parentElement)==null?void 0:o.querySelector(".field-error"))==null||l.remove())});const t=s==null?void 0:s.querySelector("[data-password-form]");t==null||t.addEventListener("submit",i=>{i.preventDefault();const a=t,o=a.querySelector("[data-password-error]"),l=a.querySelector('button[type="submit"]'),d=new FormData(a),m=String(d.get("currentPassword")??""),c=String(d.get("newPassword")??"");if(c.length<8){o&&b(o,"Your new password must be at least 8 characters.");return}l&&(l.disabled=!0),U(m,c).then(()=>{a.reset(),f("Password updated.")}).catch($=>{!v(a,$)&&o&&b(o,S($,"Could not change your password."))}).finally(()=>{l&&(l.disabled=!1)})}),(n=s==null?void 0:s.querySelector("[data-clear-wishlist]"))==null||n.addEventListener("click",()=>{window.confirm("Remove everything from your wishlist?")&&V()}),s==null||s.querySelectorAll("[data-forget]").forEach(i=>{i.addEventListener("click",()=>{const a=i.dataset.forget;a&&B(a)})})}function g(){if(!s)return;const e=G();if(!E()||!e){w=[],y=!1,s.innerHTML=X(),ee();return}s.innerHTML=se(e),D(),T(),ie()}function T(){const e=s==null?void 0:s.querySelector("[data-wishlist-grid]");if(!e)return;const t=C().map(r=>{const n=K(r);return n?Q(n):`<div class="wishlist-missing">
             <p>A saved product is no longer available.</p>
             <button type="button" class="btn btn-light" data-forget="${h(r)}">Remove</button>
           </div>`}).join("");e.innerHTML=t,L()}async function ie(){try{w=await M.orders.list(),y=!0}catch(t){y=!0,console.warn("Could not load order history:",t)}const e=s==null?void 0:s.querySelector("[data-orders]");e&&(e.innerHTML=A())}async function ne(){if(await R(),await Promise.all([Y(),z()]),Z(),L(),g(),I(()=>g()),O(()=>{if(!E())return;const e=s==null?void 0:s.querySelector("[data-wishlist]");e&&(e.innerHTML=P(),D(),T())}),window.location.hash){const e=document.querySelector(window.location.hash);e==null||e.scrollIntoView({block:"start"})}}j(()=>void ne());
