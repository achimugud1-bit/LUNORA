import{f as k,e as f,d as re,s as T,a as u,b as U,j as ne,l as se}from"./format-BAkONBBH.js";import{w as oe,x as ce,y as le,z as de,A as ue,B as fe,C as pe,D as me,d as g,E as W,t as ge}from"./bootstrap-JaefVx03.js";let m=null,p=null,w=null,E=null,I=null,h=null,z=null,N=null;const he='a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';function L(){return!!(m!=null&&m.classList.contains("open"))}function je(){m=document.querySelector(".cart-panel"),p=document.querySelector(".cart-toggle"),w=document.querySelector(".close-cart"),E=document.querySelector(".cart-count"),I=document.querySelector(".cart-total"),h=document.querySelector(".cart-items"),!(!m||!p)&&(p.addEventListener("click",ye),w==null||w.addEventListener("click",()=>x()),document.addEventListener("keydown",e=>{e.key==="Escape"&&L()&&x()}),document.addEventListener("click",e=>{if(!L())return;const t=e.target;t!=null&&t.closest(".cart-panel")||t!=null&&t.closest(".cart-toggle")||x({restoreFocus:!1})}),document.querySelectorAll(".checkout-btn").forEach(e=>{e.addEventListener("click",()=>{window.location.href="checkout.html"})}),oe(O),O())}function ye(){L()?x():M()}function M(){!m||L()||(N=document.activeElement,m.classList.add("open"),m.setAttribute("aria-hidden","false"),p==null||p.setAttribute("aria-expanded","true"),document.body.classList.add("cart-open"),w==null||w.focus(),we())}function x(e={}){var a;const{restoreFocus:t=!0}=e;!m||!L()||(m.classList.remove("open"),m.setAttribute("aria-hidden","true"),p==null||p.setAttribute("aria-expanded","false"),document.body.classList.remove("cart-open"),ke(),t&&((a=N??p)==null||a.focus()),N=null)}function be(e){const t=f(e.name),a=re([e.size,e.color]);return`
    <li class="cart-item" data-id="${f(e.id)}">
      <img src="${T(e.image,"")}" alt="${t}" loading="lazy" decoding="async" />
      <div class="cart-item-content">
        <strong>${u(e.name)}</strong>
        ${a?`<span class="cart-item-variant">${u(a)}</span>`:""}
        <span class="cart-item-price">${k(e.price)} each</span>
        <div class="cart-item-actions">
          <div class="qty-control" role="group" aria-label="Quantity controls for ${t}">
            <button class="qty-btn qty-decrease" type="button" data-id="${f(e.id)}"
              aria-label="Decrease quantity for ${t}">&minus;</button>
            <span class="qty-value" aria-live="polite">${u(e.quantity)}</span>
            <button class="qty-btn qty-increase" type="button" data-id="${f(e.id)}"
              aria-label="Increase quantity for ${t}">+</button>
          </div>
          <button class="remove-item" type="button" data-id="${f(e.id)}"
            aria-label="Remove ${t} from cart">Remove</button>
        </div>
      </div>
    </li>
  `}function O(){const e=de(),{subtotal:t,freeShippingThreshold:a}=ce();if(E){const l=le();E.textContent=String(l),E.setAttribute("aria-label",`${l} item${l===1?"":"s"} in cart`),p==null||p.setAttribute("aria-label",`Open cart, ${l} item${l===1?"":"s"}`)}if(I&&(I.textContent=k(t)),!h)return;const i=ue()?'<li class="cart-notice">You appear to be offline — this cart is saved on this device only.</li>':"";if(!e.length){h.innerHTML=`${i}<li class="empty-cart">Your cart is empty.</li>`;return}const s=a-t,r=s>0?`<li class="cart-notice">Add ${k(s)} more for free shipping.</li>`:'<li class="cart-notice success">You’ve unlocked free shipping.</li>';h.innerHTML=i+r+e.map(be).join(""),ve()}function ve(){h==null||h.querySelectorAll(".qty-btn").forEach(e=>{e.addEventListener("click",()=>{const t=Number(e.dataset.id);if(!Number.isFinite(t))return;const a=e.classList.contains("qty-increase")?1:-1;fe(t,a).catch(i=>console.error("Quantity update failed:",i))})}),h==null||h.querySelectorAll(".remove-item").forEach(e=>{e.addEventListener("click",()=>{const t=Number(e.dataset.id);Number.isFinite(t)&&pe(t).catch(a=>console.error("Remove failed:",a))})})}function $e(e){const t=Array.from(e.querySelectorAll(he));if(!t.length)return()=>{};const a=t[0],i=t[t.length-1],s=r=>{r.key==="Tab"&&(r.shiftKey&&document.activeElement===a?(r.preventDefault(),i.focus()):!r.shiftKey&&document.activeElement===i&&(r.preventDefault(),a.focus()))};return e.addEventListener("keydown",s),()=>e.removeEventListener("keydown",s)}function we(){m&&(z=$e(m))}function ke(){typeof z=="function"&&z(),z=null}function B(e){return{id:e.id,name:e.name,price:Number(e.price),oldPrice:e.old_price==null?void 0:Number(e.old_price),image:e.image??"",description:e.description??"",features:Array.isArray(e.features)?e.features:[],rating:e.rating??void 0,reviews:e.reviews??void 0,category:e.category??void 0,stock:e.stock==null?void 0:Number(e.stock),gallery:Array.isArray(e.gallery)?e.gallery:[],published:e.published==null?!0:!!e.published,featured:!!e.featured,createdAt:e.created_at}}const Ce=[{id:"linen-blend-blazer",name:"Linen Blend Blazer",price:89.99,oldPrice:129.99,image:"https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=80",description:"A tailored, lightweight essential designed to bring structure and softness to your everyday wardrobe.",features:["Premium linen blend texture","Relaxed tailored fit","Made for layering all season"],rating:"★★★★★",reviews:"(124 reviews)",category:"Women",stock:50,createdAt:"2026-01-12T09:00:00.000Z"},{id:"ribbed-knit-top",name:"Ribbed Knit Top",price:25.99,oldPrice:49,image:"https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=80",description:"Soft-touch knitwear with a flattering silhouette that layers beautifully from work to weekend.",features:["Breathable cotton blend","Stretch comfort fit","Elevated everyday staple"],rating:"★★★★★",reviews:"(98 reviews)",category:"Tops",stock:100,createdAt:"2026-02-03T09:00:00.000Z"},{id:"wide-leg-trousers",name:"Wide Leg Trousers",price:59.99,oldPrice:85.99,image:"https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80",description:"Crafted to create a fluid silhouette with a polished finish that moves effortlessly through the day.",features:["Soft drape fabric","Comfortable high-rise waist","Day-to-evening versatility"],rating:"★★★★★",reviews:"(181 reviews)",category:"Women",stock:75,createdAt:"2026-03-18T09:00:00.000Z"},{id:"leather-shoulder-bag",name:"Leather Shoulder Bag",price:79.99,oldPrice:110,image:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=80",description:"A refined everyday companion with structured lines, room for essentials, and timeless appeal.",features:["Full-grain leather finish","Spacious interior","Adjustable strap comfort"],rating:"★★★★★",reviews:"(112 reviews)",category:"Bags",stock:30,createdAt:"2026-04-27T09:00:00.000Z"},{id:"minimalist-strappy-heels",name:"Minimalist Strappy Heels",price:49.99,oldPrice:79,image:"https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=900&q=80",description:"A sleek statement heel with a refined profile that elevates evening wear and special occasions alike.",features:["Comfort cushioned insole","Lightweight design","Elegant evening-ready finish"],rating:"★★★★★",reviews:"(164 reviews)",category:"Shoes",stock:40,createdAt:"2026-05-09T09:00:00.000Z"}];let S=null,q="defaults",P=null;function Z(e){return e.reduce((t,a)=>(a!=null&&a.id&&(t[a.id]=a),t),{})}function K(){return Z(Ce)}function Q(){return S||(S=K()),S}function _(){return Object.values(Q())}function Ae(e){return Q()[e]}function Ve(){return P||(P=(async()=>{try{const e=await U.products.list({limit:100});if(!Array.isArray(e)||e.length===0)throw new Error("Empty catalogue");S=Z(e.map(B)),q="api",ne(e.map(B))}catch(e){console.warn("Product API unavailable, using cached catalogue:",e);const t=se();t&&Object.keys(t).length>0?(S=t,q="cache"):(S=K(),q="defaults")}return q})(),P)}const Y={query:"",categories:[],priceRange:null,inStock:!1,onSale:!1,sortBy:"name"};let v={...Y},F=[];function Se(){return{...v,categories:[...v.categories],priceRange:v.priceRange?[...v.priceRange]:null}}function Ue(){const e=_().map(t=>Number(t.price)).filter(t=>Number.isFinite(t));return e.length?[Math.floor(Math.min(...e)),Math.ceil(Math.max(...e))]:[0,1e3]}function We(e){v={...v,...e},G()}function Ze(){v={...Y,categories:[],priceRange:null},G()}function Le(e){return F.push(e),()=>{F=F.filter(t=>t!==e)}}function G(){const e=X(),t=Se();F.forEach(a=>a(t,e))}function qe(e,t){const a=t.toLowerCase();return e.name.toLowerCase().includes(a)||(e.description??"").toLowerCase().includes(a)||(e.category??"").toLowerCase().includes(a)||(e.features??[]).some(i=>i.toLowerCase().includes(a))}function J(e){return typeof e.oldPrice=="number"&&e.oldPrice>e.price}function Pe(e){return e.stock===void 0||e.stock>0}function D(e){const t=e.createdAt?Date.parse(e.createdAt):NaN;return Number.isNaN(t)?0:t}function Ee(e,t){const a=t.priceRange,i=a?Math.min(a[0],a[1]):-1/0,s=a?Math.max(a[0],a[1]):1/0,r=e.filter(n=>{if(t.query&&!qe(n,t.query))return!1;if(t.categories.length>0){const c=(n.category??"").toLowerCase(),o=t.categories.map(d=>d.toLowerCase());if(!c||!o.includes(c))return!1}return!(a&&(n.price<i||n.price>s)||t.inStock&&!Pe(n)||t.onSale&&!J(n))}),l=new Map(e.map((n,c)=>[n.id,c])),$=n=>l.get(n.id)??0;return r.sort((n,c)=>{switch(t.sortBy){case"price-asc":return n.price-c.price||n.name.localeCompare(c.name);case"price-desc":return c.price-n.price||n.name.localeCompare(c.name);case"newest":return D(c)-D(n)||$(c)-$(n);case"name":default:return n.name.localeCompare(c.name)}}),r}function X(){return Ee(_(),v)}function ze(e){return!J(e)||!e.oldPrice?null:Math.round((e.oldPrice-e.price)/e.oldPrice*100)}function xe(e){const t=f(e.name),a=`product.html?id=${encodeURIComponent(e.id)}`,i=ze(e),s=e.stock!==void 0&&e.stock<=0,r=me(e.id);return`
    <article
      class="product-card${s?" is-sold-out":""}"
      data-product-id="${f(e.id)}"
      data-name="${t}"
      data-price="${f(e.price)}"
      data-image="${T(e.image,"")}"
    >
      <div class="product-image">
        <a class="product-image-link" href="${a}" aria-label="View ${t}">
          <img
            src="${T(e.image,"")}"
            alt="${t}"
            width="700"
            height="560"
            loading="lazy"
            decoding="async"
          />
        </a>

        ${i?`<span class="badge badge-sale">−${i}%</span>`:""}
        ${s?'<span class="badge badge-sold-out">Sold out</span>':""}

        <button
          type="button"
          class="wishlist${r?" active":""}"
          data-product-id="${f(e.id)}"
          aria-pressed="${r}"
          aria-label="${r?"Remove":"Save"} ${t} ${r?"from":"to"} wishlist"
        >${r?"♥":"♡"}</button>
      </div>

      <div class="product-info">
        <a class="product-name-link" href="${a}">
          <h3 class="product-name">${u(e.name)}</h3>
        </a>

        <div class="price-line">
          <span class="price-text">${k(e.price)}</span>
          ${e.oldPrice?`<span class="old-price">${k(e.oldPrice)}</span>`:""}
        </div>

        <div class="product-rating">
          <span class="rating" aria-hidden="true">${u(e.rating??"")}</span>
          <span class="reviews">${u(e.reviews??"")}</span>
        </div>

        <button
          class="add-to-cart"
          type="button"
          data-product-id="${f(e.id)}"
          ${s?"disabled":""}
        >${s?"Sold out":"Add to cart"}</button>
      </div>
    </article>
  `}function Fe(){return`
    <article class="product-card skeleton-card" aria-hidden="true">
      <div class="product-image skeleton-block"></div>
      <div class="product-info">
        <div class="skeleton-line" style="width:70%"></div>
        <div class="skeleton-line" style="width:40%"></div>
        <div class="skeleton-line skeleton-button"></div>
      </div>
    </article>
  `}let ee=null,R=".product-grid";function Ke(e=".product-grid",t=5){const a=document.querySelector(e);a&&(a.innerHTML=Array.from({length:t},Fe).join(""))}function Te(e=R){const t=document.querySelector(e);if(!t)return;ee=t,R=e;let a=X();t.dataset.featuredOnly==="true"&&(a=a.filter(i=>i.featured)),t.innerHTML=a.length?a.map(xe).join(""):`<div class="grid-empty">
         <p>No products match your filters.</p>
         <button type="button" class="btn btn-light" data-clear-filters>Clear all filters</button>
       </div>`,Ie(t)}let H=!1;function te(){H||(H=!0,document.addEventListener("click",Ne))}function Ie(e){te(),e.querySelectorAll("[data-bound]").forEach(t=>{t.removeAttribute("data-bound")})}function Ne(e){const t=e.target;if(!t)return;if(t.closest("[data-clear-filters]")){document.dispatchEvent(new CustomEvent("fashionhub:clear-filters"));return}const a=t.closest(".add-to-cart");if(a){Re(a);return}const i=t.closest(".wishlist");i&&Me(i)}function Qe(){te()}async function Re(e){if(e.disabled||e.dataset.busy==="true")return;const t=e.closest(".product-card")??e.closest(".product-detail");if(!t){console.error("Could not find a product container for this button"),g("Could not add that product to your cart");return}const a=t.dataset.productId??t.dataset.id,i=t.dataset.name,s=Number(t.dataset.price),r=t.dataset.image??"";if(!a)return g("Product ID is missing");if(!i)return g("Product name is missing");if(!Number.isFinite(s)||s<=0)return g("Invalid product price");e.dataset.busy="true",e.disabled=!0;const l=e.textContent??"Add to cart";e.textContent="Adding…";const $={id:a,name:i,price:s,image:r};try{await W($),g(`${i} added to cart`),ie(e),M()}catch(n){console.error("Add to cart failed:",n),e.disabled=!1,e.textContent=l,g(ae(n,"Could not add product to cart"))}finally{delete e.dataset.busy}}function ae(e,t){const a=e==null?void 0:e.data;return(a==null?void 0:a.error)||t}function ie(e){e&&(e.textContent="Added ✓",e.disabled=!0,window.setTimeout(()=>{e.textContent="Add to cart",e.disabled=!1},1200))}function Me(e){const t=e.dataset.productId;if(!t)return;const a=ge(t);e.classList.toggle("active",a),e.textContent=a?"♥":"♡",e.setAttribute("aria-pressed",String(a));const i=e.getAttribute("aria-label")??"";e.setAttribute("aria-label",i.replace(a?/^Save\s/i:/^Remove\s/i,a?"Remove ":"Save "))}Le(()=>{ee&&Te(R)});function _e(e="#product-detail-root"){const t=document.querySelector(e);if(!t)return;const a=new URLSearchParams(window.location.search).get("id")??"linen-blend-blazer",i=Ae(a);if(!i){t.innerHTML=`
      <div class="product-not-found">
        <h1>We couldn't find that piece</h1>
        <p>The product you're looking for is no longer available.</p>
        <a class="btn btn-primary" href="shop.html">Back to the shop</a>
      </div>`,document.title="FashionHub | Product not found";return}document.title=`FashionHub | ${i.name}`,t.dataset.id=i.id,t.dataset.name=i.name,t.dataset.price=String(i.price),t.dataset.image=i.image;const s=u(i.name),r=i.stock!==void 0&&i.stock<=0;t.innerHTML=`
    <div class="product-detail-image">
      <img src="${T(i.image,"")}" alt="${f(i.name)}" />
      ${r?'<span class="badge badge-sold-out">Sold out</span>':""}
    </div>

    <div class="product-detail-content">
      <p class="product-detail-breadcrumb">
        <a href="shop.html">Shop</a> /
        ${i.category?`<a href="shop.html?category=${encodeURIComponent(i.category)}">${u(i.category)}</a> / `:""}
        ${s}
      </p>

      <h1>${s}</h1>

      <div class="product-detail-price">
        <strong>${k(i.price)}</strong>
        ${i.oldPrice?`<span>${k(i.oldPrice)}</span>`:""}
      </div>

      <div class="product-detail-meta">
        <span aria-hidden="true">${u(i.rating??"")}</span>
        <span>${u(i.reviews??"")}</span>
        ${i.stock!==void 0?`<span class="stock-note${r?" out":""}">${r?"Out of stock":`${i.stock} in stock`}</span>`:""}
      </div>

      <p class="product-detail-description">${u(i.description)}</p>

      <div class="product-detail-options">
        <fieldset class="option-group">
          <legend>Size</legend>
          <div class="size-options" id="size-options"></div>
        </fieldset>
        <fieldset class="option-group">
          <legend>Colour</legend>
          <div class="color-options" id="color-options"></div>
        </fieldset>
      </div>

      <div class="product-detail-actions">
        <button class="add-to-cart" type="button" ${r?"":"disabled"}>
          ${r?"Sold out":"Loading…"}
        </button>
        <a class="secondary-btn" href="shop.html">Continue shopping</a>
      </div>

      <ul class="product-detail-list">
        ${(i.features??[]).map(l=>`<li>${u(l)}</li>`).join("")}
      </ul>
    </div>
  `,!r&&Oe(t,i)}async function Oe(e,t){const a=e.querySelector(".add-to-cart"),i=e.querySelector("#size-options"),s=e.querySelector("#color-options");let r=[];try{r=await U.products.variants(t.id),Array.isArray(r)||(r=[])}catch(o){console.error("Failed to load variants:",o)}const l=V(r.map(o=>o.size)),$=V(r.map(o=>o.color)),n={sizes:l,colors:$,selectedSize:null,selectedColor:null,selectedVariantId:null};function c(){var C;i&&(i.innerHTML=n.sizes.map(y=>j("size-btn",y,n.selectedSize,r)).join("")),s&&(s.innerHTML=n.colors.map(y=>j("color-btn",y,n.selectedColor,r)).join(""));const o=n.sizes.length>0,d=n.colors.length>0;if(n.selectedVariantId=(!o||n.selectedSize)&&(!d||n.selectedColor)?((C=Be(r,n))==null?void 0:C.id)??null:null,!!a)if(!o&&!d)a.disabled=!1,a.textContent="Add to cart";else if(n.selectedVariantId!==null){const y=r.find(A=>A.id===n.selectedVariantId),b=Number((y==null?void 0:y.stock)??0);a.disabled=b<=0,a.textContent=b<=0?"Sold out":"Add to cart"}else a.disabled=!0,a.textContent="Select options first"}i==null||i.addEventListener("click",o=>{const d=o.target.closest(".size-btn");d&&(n.selectedSize=d.dataset.value??null,c())}),s==null||s.addEventListener("click",o=>{const d=o.target.closest(".color-btn");d&&(n.selectedColor=d.dataset.value??null,c())}),c(),a==null||a.addEventListener("click",async()=>{if(!a||a.disabled)return;if((l.length>0||$.length>0)&&n.selectedVariantId===null){g("Please select your options");return}const o=e.dataset.id,d=e.dataset.name,C=Number(e.dataset.price),y=e.dataset.image??"";if(!o||!d||!Number.isFinite(C)||C<=0){g("Invalid product information");return}const b=r.find(A=>A.id===n.selectedVariantId);a.disabled=!0,a.textContent="Adding…";try{await W({id:o,name:d,price:C,image:y,variantId:n.selectedVariantId??void 0,size:(b==null?void 0:b.size)??void 0,color:(b==null?void 0:b.color)??void 0}),g(`${d} added to cart`),ie(a),M()}catch(A){console.error("Failed to add product to cart:",A),a.disabled=!1,a.textContent="Add to cart",g(ae(A,"Could not add product to cart"))}})}function j(e,t,a,i){const s=!i.some(r=>(r.size===t||r.color===t)&&Number(r.stock)>0);return`
    <button
      type="button"
      class="option-btn ${e}${a===t?" selected":""}${s?" sold-out":""}"
      data-value="${f(t)}"
      ${s?'disabled aria-disabled="true"':""}
      title="${s?"Sold out":f(t)}"
    >${u(t)}</button>
  `}function Be(e,t){return e.find(a=>{const i=t.sizes.length===0||a.size===t.selectedSize,s=t.colors.length===0||a.color===t.selectedColor;return i&&s})}function V(e){return[...new Set(e.filter(t=>!!t))]}export{Qe as a,Se as b,xe as c,X as d,Ue as e,Le as f,Ae as g,Ke as h,je as i,Te as j,_e as k,Ve as l,Ze as r,We as s};
