import{a as d,e as l,s as x,f as q,b as h,A as V}from"./format-BAkONBBH.js";import{o as Q,b as W,c as C,k,l as M,d as c,h as B,j as X,m as J,n as T}from"./bootstrap-JaefVx03.js";const Z=[{id:"dashboard",label:"Dashboard"},{id:"products",label:"Products"},{id:"categories",label:"Categories"},{id:"content",label:"Homepage"},{id:"orders",label:"Orders"},{id:"subscribers",label:"Subscribers"}];function ee(e,t,a){return t==="create"&&(e!=null&&e.canCreateAdmin)?ae(e,a):te(e,a)}function te(e,t){return`
    <section class="admin-gate">
      <p class="eyebrow">Restricted</p>
      <h1>Admin sign in</h1>
      <p class="admin-gate-lede">
        This area needs an account with the <code>admin</code> role.
      </p>

      <form class="admin-gate-form" data-gate-form novalidate>
        <label><span>Email</span>
          <input type="email" name="email" autocomplete="username" required autofocus />
        </label>
        <label><span>Password</span>
          <input type="password" name="password" autocomplete="current-password" required />
        </label>

        ${t?`<p class="form-error" role="alert">${d(t)}</p>`:""}

        <button type="submit" class="btn btn-primary">Sign in</button>
      </form>

      ${e!=null&&e.canCreateAdmin?`<div class="admin-gate-alt">
               <span>No admin account yet?</span>
               <button type="button" class="btn btn-light" data-gate-create>
                 ${e.firstRun?"Create the first admin account":"Create an admin account"}
               </button>
             </div>`:`<div class="admin-gate-locked">
               <p>
                 Admin sign-up is closed because an administrator already exists.
               </p>
               <p>
                 Ask an existing admin to promote your account from
                 <strong>Dashboard → Team &amp; access</strong>, or set
                 <code>ADMIN_SETUP_KEY</code> in <code>backend/.env</code> and restart the API.
               </p>
             </div>`}

      <p><a class="link-more" href="index.html">← Back to the store</a></p>
    </section>
  `}function ae(e,t){return`
    <section class="admin-gate">
      <p class="eyebrow">${e.firstRun?"First run":"Administrator"}</p>
      <h1>Create an admin account</h1>

      <div class="admin-gate-note" role="note">
        ${e.firstRun?`This store has no administrator yet, so the first account created here gets
               full admin access. If you already registered this email on the storefront,
               enter that account's password and it will be upgraded instead of duplicated.`:`An administrator already exists, so the server's setup key is required.
               You'll find it as <code>ADMIN_SETUP_KEY</code> in <code>backend/.env</code>.`}
      </div>

      <form class="admin-gate-form" data-create-admin-form novalidate>
        <div class="form-grid">
          <label><span>First name</span>
            <input type="text" name="firstName" autocomplete="given-name" placeholder="Ada" />
          </label>
          <label><span>Last name</span>
            <input type="text" name="lastName" autocomplete="family-name" placeholder="Lovelace" />
          </label>
        </div>

        <label><span>Email</span>
          <input type="email" name="email" autocomplete="username" required />
        </label>

        <label><span>Password</span>
          <input type="password" name="password" autocomplete="new-password" required minlength="8"
            aria-describedby="admin-pw-hint" />
          <span class="field-hint" id="admin-pw-hint">At least 8 characters.</span>
        </label>

        ${e.requiresSetupKey?`<label><span>Setup key</span>
                <input type="password" name="setupKey" autocomplete="off" required
                  placeholder="ADMIN_SETUP_KEY" />
               </label>`:""}

        ${t?`<p class="form-error" role="alert">${d(t)}</p>`:""}

        <div class="admin-form-actions">
          <button type="submit" class="btn btn-primary">Create admin account</button>
          <button type="button" class="btn btn-light" data-gate-back>I already have one</button>
        </div>
      </form>

      <p><a class="link-more" href="index.html">← Back to the store</a></p>
    </section>
  `}function re(e,t){return`
    <header class="admin-header">
      <div>
        <p class="eyebrow">LUNORA</p>
        <h1>Store admin</h1>
      </div>
      <div class="admin-header-actions">
        <span class="admin-user">${d(t)}</span>
        <a class="btn btn-light" href="index.html" target="_blank" rel="noopener">View store</a>
        <button type="button" class="btn" data-admin-sign-out>Sign out</button>
      </div>
    </header>

    <nav class="admin-tabs" role="tablist" aria-label="Admin sections">
      ${Z.map(a=>`
        <button type="button" role="tab" class="admin-tab${a.id===e?" active":""}"
          data-tab="${l(a.id)}" aria-selected="${a.id===e}">${d(a.label)}</button>`).join("")}
    </nav>

    <section class="admin-panel" data-panel aria-live="polite">
      <p class="admin-loading">Loading…</p>
    </section>
  `}function v(e,t,a=""){return`
    <div class="stat-card ${a}">
      <span class="stat-value">${d(t)}</span>
      <span class="stat-label">${d(e)}</span>
    </div>
  `}function ne(e,t){return`
    <h3>Team &amp; access</h3>
    <p class="field-hint">
      Anyone marked <strong>Admin</strong> can sign in here and change products, homepage
      content and orders. You cannot remove your own access.
    </p>

    ${e.length?`<ul class="admin-list">
            ${e.map(a=>{const r=[a.firstName,a.lastName].filter(Boolean).join(" ")||"—",i=a.id===t,s=a.role==="admin";return`
              <li>
                <span>
                  <strong>${d(r)}</strong>
                  <span class="admin-sub">${d(a.email)}</span>
                  <span class="admin-sub">
                    ${d(a.orderCount)} order${a.orderCount===1?"":"s"}
                    ${i?" · <em>you</em>":""}
                  </span>
                </span>
                <span class="role-pill ${s?"role-admin":""}">${d(s?"Admin":"Customer")}</span>
                ${i?"":`<button type="button" class="btn btn-light" data-set-role="${l(a.id)}" data-role="${s?"customer":"admin"}">
                         ${s?"Remove admin":"Make admin"}
                       </button>`}
              </li>`}).join("")}
           </ul>`:'<p class="admin-empty">No accounts yet.</p>'}
  `}function ie(e){return`
    <h2>Overview</h2>

    <div class="stat-grid">
      ${v("Revenue (paid)",q(Number(e.revenue)))}
      ${v("Orders",String(e.orders))}
      ${v("Awaiting payment",String(e.awaitingPayment),e.awaitingPayment?"warn":"")}
      ${v("Customers",String(e.customers))}
      ${v("Products",String(e.products))}
      ${v("Live on the site",String(e.published))}
      ${v("Hidden",String(e.hidden),e.hidden?"warn":"")}
      ${v("Featured on homepage",String(e.featured))}
      ${v("Subscribers",String(e.subscribers))}
    </div>

    <h3>Low stock (5 or fewer)</h3>
    ${e.lowStock.length?`<ul class="admin-list">
            ${e.lowStock.map(t=>`
              <li>
                <span>${d(t.name)}</span>
                <strong class="${t.stock===0?"danger":"warn"}">${d(t.stock)} left</strong>
                <button type="button" class="btn btn-light" data-edit-product="${l(t.id)}">
                  Edit
                </button>
              </li>`).join("")}
           </ul>`:'<p class="admin-empty">Nothing is running low.</p>'}
  `}function R(e,t){const a=t?e.filter(r=>r.name.toLowerCase().includes(t.toLowerCase())||r.id.toLowerCase().includes(t.toLowerCase())||(r.category??"").toLowerCase().includes(t.toLowerCase())):e;return`
    <div class="admin-toolbar">
      <h2>Products <span class="admin-count">${a.length}</span></h2>
      <div class="admin-toolbar-actions">
        <input type="search" class="admin-search" data-product-search
          placeholder="Filter by name, id or category…" value="${l(t)}"
          aria-label="Filter products" />
        <button type="button" class="btn btn-primary" data-new-product>+ Add product</button>
      </div>
    </div>

    ${a.length?`<div class="admin-table-wrap">
            <table class="admin-table">
              <thead>
                <tr>
                  <th scope="col">Product</th>
                  <th scope="col">Category</th>
                  <th scope="col" class="num">Price</th>
                  <th scope="col" class="num">Stock</th>
                  <th scope="col">On site</th>
                  <th scope="col">Homepage</th>
                  <th scope="col"><span class="visually-hidden">Actions</span></th>
                </tr>
              </thead>
              <tbody>
                ${a.map(se).join("")}
              </tbody>
            </table>
           </div>`:'<p class="admin-empty">No products match that filter.</p>'}
  `}function se(e){const t=Number(e.stock)<=0;return`
    <tr data-product-row="${l(e.id)}">
      <td>
        <div class="admin-product-cell">
          ${e.image?`<img src="${x(e.image,"")}" alt="" loading="lazy" decoding="async" />`:""}
          <div>
            <strong>${d(e.name)}</strong>
            <span class="admin-id">${d(e.id)}</span>
          </div>
        </div>
      </td>
      <td>${d(e.category??"—")}</td>
      <td class="num">
        ${q(Number(e.price))}
        ${e.old_price?`<span class="admin-was">${q(Number(e.old_price))}</span>`:""}
      </td>
      <td class="num ${t?"danger":""}">${d(e.stock)}</td>
      <td>
        <label class="switch">
          <input type="checkbox" data-toggle="published" data-id="${l(e.id)}"
            ${e.published?"checked":""} />
          <span class="switch-track" aria-hidden="true"></span>
          <span class="visually-hidden">${d(e.name)} visible on the site</span>
        </label>
      </td>
      <td>
        <label class="switch">
          <input type="checkbox" data-toggle="featured" data-id="${l(e.id)}"
            ${e.featured?"checked":""} />
          <span class="switch-track" aria-hidden="true"></span>
          <span class="visually-hidden">${d(e.name)} featured on the homepage</span>
        </label>
      </td>
      <td class="admin-actions">
        <button type="button" class="btn btn-light" data-edit-product="${l(e.id)}">Edit</button>
        <button type="button" class="btn btn-danger" data-delete-product="${l(e.id)}">Delete</button>
      </td>
    </tr>
  `}function oe(){return{id:"",name:"",price:"",old_price:"",category:"",stock:"0",image:"",gallery:[],description:"",features:[],rating:"",reviews:"",published:!0,featured:!1,sizes:"",colors:"",variantStock:{}}}function de(e,t,a){return{id:e.id,name:e.name??"",price:e.price!=null?String(e.price):"",old_price:e.old_price!=null?String(e.old_price):"",category:e.category??"",stock:String(e.stock??0),image:e.image??"",gallery:[...e.gallery??[]],description:e.description??"",features:[...e.features??[]],rating:e.rating??"",reviews:e.reviews??"",published:e.published!==!1,featured:!!e.featured,sizes:t.join(", "),colors:a.join(", "),variantStock:{}}}function le(e,t){return`
    <div class="admin-toolbar">
      <h2>${t?"Add a product":`Edit · ${d(e.name||e.id)}`}</h2>
      <button type="button" class="btn btn-light" data-cancel-product>← Back to products</button>
    </div>

    <form class="admin-form" data-product-form novalidate>
      <fieldset>
        <legend>Basics</legend>

        <div class="form-grid">
          <label><span>Name</span>
            <input type="text" name="name" value="${l(e.name)}" required maxlength="140" />
          </label>
          <label><span>URL slug (id)</span>
            <input type="text" name="id" value="${l(e.id)}" required
              pattern="[a-z0-9]+(-[a-z0-9]+)*" ${t?"":"readonly"}
              aria-describedby="slug-hint" placeholder="linen-blend-blazer" />
            <span class="field-hint" id="slug-hint">
              Lowercase letters, numbers and dashes.${t?" Generated from the name.":" Cannot be changed."}
            </span>
          </label>
        </div>

        <div class="form-grid">
          <label><span>Price</span>
            <input type="number" name="price" value="${l(e.price)}" min="0" step="0.01" required />
          </label>
          <label><span>Sale price (optional)</span>
            <input type="number" name="old_price" value="${l(e.old_price)}" min="0" step="0.01"
              aria-describedby="old-price-hint" />
            <span class="field-hint" id="old-price-hint">Shown struck through when higher than the price.</span>
          </label>
        </div>

        <div class="form-grid">
          <label><span>Category</span>
            <input type="text" name="category" value="${l(e.category)}" maxlength="60"
              list="category-options" placeholder="Women" />
            <datalist id="category-options"></datalist>
          </label>
          <label><span>Stock (product level)</span>
            <input type="number" name="stock" value="${l(e.stock)}" min="0" step="1" />
          </label>
        </div>

        <label><span>Description</span>
          <textarea name="description" rows="4" maxlength="4000">${d(e.description)}</textarea>
        </label>

        <label><span>Features (one per line)</span>
          <textarea name="features" rows="3" aria-describedby="features-hint">${d(e.features.join(`
`))}</textarea>
          <span class="field-hint" id="features-hint">Shown as bullet points on the product page.</span>
        </label>
      </fieldset>

      <fieldset>
        <legend>Images</legend>

        <label><span>Main image</span>
          <div class="image-picker">
            <img class="image-preview" data-image-preview
              src="${x(e.image,"")}" alt="Preview" ${e.image?"":"hidden"} />
            <div class="image-picker-fields">
              <input type="url" name="image" value="${l(e.image)}"
                placeholder="https://… or /uploads/…" data-image-input />
              <input type="file" accept="image/png,image/jpeg,image/webp,image/gif,image/avif"
                data-image-upload />
            </div>
          </div>
        </label>

        <div class="gallery-block">
          <span class="field-label">Gallery (up to 6 extra images)</span>
          <div class="gallery-list" data-gallery-list>
            ${e.gallery.map(ce).join("")||'<p class="admin-empty">No extra images yet.</p>'}
          </div>
          <div class="gallery-add">
            <input type="url" placeholder="https://… or upload below" data-gallery-input />
            <button type="button" class="btn btn-light" data-gallery-add>Add URL</button>
            <input type="file" accept="image/png,image/jpeg,image/webp,image/gif,image/avif"
              data-gallery-upload />
          </div>
        </div>
      </fieldset>

      <fieldset>
        <legend>Visibility</legend>
        <label class="checkbox-row">
          <input type="checkbox" name="published" ${e.published?"checked":""} />
          <span><strong>Published</strong> — visible in the shop and on product pages.</span>
        </label>
        <label class="checkbox-row">
          <input type="checkbox" name="featured" ${e.featured?"checked":""} />
          <span><strong>Featured</strong> — shown in the homepage “Most Loved Picks” grid.</span>
        </label>

        <div class="form-grid">
          <label><span>Rating display (optional)</span>
            <input type="text" name="rating" value="${l(e.rating)}" maxlength="40" placeholder="★★★★★" />
          </label>
          <label><span>Reviews display (optional)</span>
            <input type="text" name="reviews" value="${l(e.reviews)}" maxlength="80" placeholder="(124 reviews)" />
          </label>
        </div>
      </fieldset>

      <fieldset>
        <legend>Sizes &amp; colours</legend>
        <p class="field-hint">
          Leave both blank for a one-size product. Otherwise every size × colour combination
          becomes a selectable option with its own stock.
        </p>

        <div class="form-grid">
          <label><span>Sizes (comma separated)</span>
            <input type="text" name="sizes" value="${l(e.sizes)}" data-variant-sizes
              placeholder="XS, S, M, L, XL" />
          </label>
          <label><span>Colours (comma separated)</span>
            <input type="text" name="colors" value="${l(e.colors)}" data-variant-colors
              placeholder="Beige, Black" />
          </label>
        </div>

        <button type="button" class="btn btn-light" data-build-matrix>Build stock grid</button>
        <div class="variant-matrix" data-variant-matrix></div>
      </fieldset>

      <p class="form-error" data-product-error role="alert" hidden></p>

      <div class="admin-form-actions">
        <button type="submit" class="btn btn-primary">${t?"Create product":"Save changes"}</button>
        <button type="button" class="btn btn-light" data-cancel-product>Cancel</button>
      </div>
    </form>
  `}function ce(e){return`
    <div class="gallery-item" data-gallery-item>
      <img src="${x(e,"")}" alt="" loading="lazy" decoding="async" />
      <input type="hidden" name="gallery" value="${l(e)}" />
      <button type="button" class="gallery-remove" data-gallery-remove aria-label="Remove image">×</button>
    </div>
  `}function ue(e,t,a){return!e.length||!t.length?"":`
    <table class="admin-table variant-table">
      <thead>
        <tr>
          <th scope="col">Size \\ Colour</th>
          ${t.map(r=>`<th scope="col">${d(r)}</th>`).join("")}
        </tr>
      </thead>
      <tbody>
        ${e.map(r=>`
          <tr>
            <th scope="row">${d(r)}</th>
            ${t.map(i=>{const s=`${r}|${i}`;return`
              <td>
                <label class="visually-hidden" for="v-${l(s)}">
                  Stock for ${d(r)} ${d(i)}
                </label>
                <input type="number" min="0" step="1" class="variant-stock"
                  id="v-${l(s)}" data-size="${l(r)}"
                  data-color="${l(i)}" value="${l(a[s]??0)}" />
              </td>`}).join("")}
          </tr>`).join("")}
      </tbody>
    </table>
    <p class="field-hint">Saving replaces this product’s variant list. Existing size/colour pairs keep their identity.</p>
  `}function me(){return{id:null,name:"",slug:"",description:"",image:"",sortOrder:"",published:!0}}function pe(e){return{id:e.id,name:e.name,slug:e.slug,description:e.description??"",image:e.image??"",sortOrder:String(e.sortOrder??0),published:e.published!==!1}}function ge(e){return`
    <div class="admin-toolbar">
      <h2>Categories <span class="admin-count">${e.length}</span></h2>
      <div class="admin-toolbar-actions">
        <button type="button" class="btn btn-primary" data-new-category>+ Add category</button>
      </div>
    </div>

    <p class="admin-lede">
      Categories become collection pages (<code>shop.html?category=slug</code>), the tiles on
      the homepage, the filter list in the shop and the links in the header navigation.
      Hiding one removes it from all of those without touching its products.
    </p>

    ${e.length?`<div class="admin-table-wrap">
            <table class="admin-table">
              <thead>
                <tr>
                  <th scope="col">Category</th>
                  <th scope="col">Slug</th>
                  <th scope="col" class="num">Products</th>
                  <th scope="col" class="num">Order</th>
                  <th scope="col">On site</th>
                  <th scope="col"><span class="visually-hidden">Actions</span></th>
                </tr>
              </thead>
              <tbody>
                ${e.map(t=>`
                <tr>
                  <td>
                    <div class="admin-product-cell">
                      ${t.image?`<img src="${x(t.image,"")}" alt="" loading="lazy" decoding="async" />`:""}
                      <div>
                        <strong>${d(t.name)}</strong>
                        ${t.description?`<span class="admin-sub">${d(t.description)}</span>`:""}
                      </div>
                    </div>
                  </td>
                  <td><span class="admin-id">${d(t.slug)}</span></td>
                  <td class="num">${d(t.productCount)}</td>
                  <td class="num">${d(t.sortOrder)}</td>
                  <td>
                    <label class="switch">
                      <input type="checkbox" data-toggle-category="${l(t.id)}"
                        ${t.published?"checked":""} />
                      <span class="switch-track" aria-hidden="true"></span>
                      <span class="visually-hidden">${d(t.name)} visible on the site</span>
                    </label>
                  </td>
                  <td class="admin-actions">
                    <a class="btn btn-light" href="../shop.html?category=${l(t.slug)}"
                      target="_blank" rel="noopener">View</a>
                    <button type="button" class="btn btn-light" data-edit-category="${l(t.id)}">Edit</button>
                    <button type="button" class="btn btn-danger" data-delete-category="${l(t.id)}">Delete</button>
                  </td>
                </tr>`).join("")}
              </tbody>
            </table>
           </div>`:'<p class="admin-empty">No categories yet — add your first collection.</p>'}
  `}function he(e,t){return`
    <div class="admin-toolbar">
      <h2>${t?"Add a category":`Edit · ${d(e.name||e.slug)}`}</h2>
      <button type="button" class="btn btn-light" data-cancel-category>← Back to categories</button>
    </div>

    <form class="admin-form" data-category-form novalidate>
      <fieldset>
        <legend>Collection</legend>

        <div class="form-grid">
          <label><span>Name</span>
            <input type="text" name="name" value="${l(e.name)}" required maxlength="60"
              placeholder="Men" />
          </label>
          <label><span>Slug (used in the URL)</span>
            <input type="text" name="slug" value="${l(e.slug)}"
              pattern="[a-z0-9]+(-[a-z0-9]+)*" placeholder="men"
              aria-describedby="cat-slug-hint" />
            <span class="field-hint" id="cat-slug-hint">
              Optional — generated from the name. Becomes
              <code>shop.html?category=…</code>
            </span>
          </label>
        </div>

        <label><span>Description (shown on the homepage tile)</span>
          <textarea name="description" rows="2" maxlength="500">${d(e.description)}</textarea>
        </label>

        <label><span>Tile image</span>
          <div class="image-picker">
            <img class="image-preview" data-category-preview
              src="${x(e.image,"")}" alt="Preview" ${e.image?"":"hidden"} />
            <div class="image-picker-fields">
              <input type="url" name="image" value="${l(e.image)}"
                placeholder="https://… or /uploads/…" data-category-image-input />
              <input type="file" accept="image/png,image/jpeg,image/webp,image/gif,image/avif"
                data-category-upload />
            </div>
          </div>
        </label>

        <div class="form-grid">
          <label><span>Sort order</span>
            <input type="number" name="sortOrder" value="${l(e.sortOrder)}" min="0" step="10"
              aria-describedby="cat-order-hint" />
            <span class="field-hint" id="cat-order-hint">Lower numbers appear first everywhere.</span>
          </label>
          <label class="checkbox-row">
            <input type="checkbox" name="published" ${e.published?"checked":""} />
            <span><strong>Published</strong> — shown as a tile, filter, nav link and collection page.</span>
          </label>
        </div>
      </fieldset>

      <p class="form-error" data-category-error role="alert" hidden></p>

      <div class="admin-form-actions">
        <button type="submit" class="btn btn-primary">${t?"Create category":"Save changes"}</button>
        <button type="button" class="btn btn-light" data-cancel-category>Cancel</button>
      </div>
    </form>
  `}const be=[{title:"Announcement bar",description:"A strip across the very top of the homepage. Leave it blank to hide it.",fields:[{key:"announcement",label:"Message",type:"text",hint:"e.g. Free shipping this weekend only"}]},{title:"Hero",description:"The large panel at the top of the homepage.",fields:[{key:"heroEyebrow",label:"Eyebrow (small line above the heading)"},{key:"heroTitle",label:"Heading"},{key:"heroSubtitle",label:"Subtitle",type:"textarea"},{key:"heroCtaPrimaryLabel",label:"Primary button label"},{key:"heroCtaPrimaryHref",label:"Primary button link",type:"url"},{key:"heroCtaSecondaryLabel",label:"Secondary button label"},{key:"heroCtaSecondaryHref",label:"Secondary button link",type:"url"},{key:"heroImage",label:"Hero image URL",type:"url"},{key:"heroImageAlt",label:"Hero image description (alt text)"}]},{title:"Trust badges",description:"The three small promises under the hero buttons.",fields:[{key:"feature1Title",label:"Badge 1 title"},{key:"feature1Text",label:"Badge 1 text"},{key:"feature2Title",label:"Badge 2 title"},{key:"feature2Text",label:"Badge 2 text"},{key:"feature3Title",label:"Badge 3 title"},{key:"feature3Text",label:"Badge 3 text"}]},{title:"Featured section",description:"The heading above the homepage product grid. Choose which products appear there with the “Homepage” switch on the Products tab.",fields:[{key:"featuredSectionTitle",label:"Section heading"},{key:"featuredSectionLinkLabel",label:"Link label"},{key:"featuredSectionLinkHref",label:"Link target",type:"url"}]},{title:"Newsletter",description:"The sign-up block near the bottom of the homepage.",fields:[{key:"newsletterKicker",label:"Kicker"},{key:"newsletterTitle",label:"Heading"},{key:"newsletterText",label:"Body",type:"textarea"}]},{title:"Footer",description:"The blurb beside the brand name.",fields:[{key:"footerBlurb",label:"Footer blurb",type:"textarea"}]}];function ye(e,t){const a=new Set(t??[]);return`
    <div class="admin-toolbar">
      <h2>Homepage content</h2>
      <div class="admin-toolbar-actions">
        <a class="btn btn-light" href="index.html" target="_blank" rel="noopener">Preview the homepage</a>
      </div>
    </div>

    <p class="admin-lede">
      These fields write straight to the live homepage. Text is inserted as plain text and
      links are validated, so nothing here can inject scripts.
    </p>

    <form class="admin-form" data-settings-form novalidate>
      ${be.map(r=>`
        <fieldset>
          <legend>${d(r.title)}</legend>
          <p class="field-hint">${d(r.description)}</p>
          ${r.fields.map(i=>{const s=e[i.key]??"",o=a.has(i.key),u=i.type==="textarea"?`<textarea name="${l(i.key)}" rows="3">${d(s)}</textarea>`:`<input type="${i.type==="url"?"url":"text"}"
                      name="${l(i.key)}" value="${l(s)}" />`;return`
              <label class="${o?"just-saved":""}">
                <span>${d(i.label)}${o?' <em class="saved-flag">saved</em>':""}</span>
                ${u}
                ${i.hint?`<span class="field-hint">${d(i.hint)}</span>`:""}
              </label>`}).join("")}
          <button type="button" class="btn btn-light btn-small"
            data-reset-group="${l(r.fields.map(i=>i.key).join(","))}">
            Reset this section
          </button>
        </fieldset>`).join("")}

      <p class="form-error" data-settings-error role="alert" hidden></p>

      <div class="admin-form-actions">
        <button type="submit" class="btn btn-primary">Save homepage content</button>
        <button type="button" class="btn btn-light" data-reset-all-settings>Reset everything</button>
      </div>
    </form>
  `}const fe=["pending_payment","paid","shipped","delivered","cancelled","refunded"];function ve(e){return`
    <div class="admin-toolbar">
      <h2>Orders <span class="admin-count">${e.length}</span></h2>
    </div>

    ${e.length?`<div class="admin-table-wrap">
            <table class="admin-table">
              <thead>
                <tr>
                  <th scope="col">Order</th>
                  <th scope="col">Customer</th>
                  <th scope="col">Placed</th>
                  <th scope="col" class="num">Items</th>
                  <th scope="col" class="num">Total</th>
                  <th scope="col">Status</th>
                </tr>
              </thead>
              <tbody>
                ${e.map($e).join("")}
              </tbody>
            </table>
           </div>`:'<p class="admin-empty">No orders yet.</p>'}
  `}function $e(e){const t=[e.first_name,e.last_name].filter(Boolean).join(" ")||"—";return`
    <tr>
      <td><span class="admin-id">${d(e.id)}</span></td>
      <td>
        <strong>${d(t)}</strong>
        <span class="admin-sub">${d(e.email)}</span>
        <span class="admin-sub">${d([e.city,e.country].filter(Boolean).join(", "))}</span>
      </td>
      <td>${d(D(e.created_at))}</td>
      <td class="num">${d(e.item_count??0)}</td>
      <td class="num">${q(Number(e.total))}</td>
      <td>
        <label class="visually-hidden" for="status-${l(e.id)}">Order status</label>
        <select id="status-${l(e.id)}" data-order-status data-id="${l(e.id)}">
          ${fe.map(a=>`
            <option value="${l(a)}" ${a===e.status?"selected":""}>
              ${d(Se(a))}
            </option>`).join("")}
        </select>
      </td>
    </tr>
  `}function we(e){const t=e.map(a=>a.email).join(`
`);return`
    <div class="admin-toolbar">
      <h2>Newsletter subscribers <span class="admin-count">${e.length}</span></h2>
      ${e.length?`<div class="admin-toolbar-actions">
              <button type="button" class="btn btn-light" data-copy-emails>Copy all emails</button>
             </div>`:""}
    </div>

    ${e.length?`<textarea class="admin-csv" readonly rows="8" aria-label="Subscriber email addresses">${d(t)}</textarea>
           <ul class="admin-list">
             ${e.slice(0,100).map(a=>`
               <li>
                 <span>${d(a.email)}</span>
                 <span class="admin-sub">${d(D(a.created_at))}</span>
               </li>`).join("")}
           </ul>
           ${e.length>100?`<p class="admin-empty">Showing the first 100 of ${e.length}.</p>`:""}`:'<p class="admin-empty">Nobody has signed up yet.</p>'}
  `}function Se(e){switch(e){case"pending_payment":return"Awaiting payment";case"paid":return"Paid";case"shipped":return"Shipped";case"delivered":return"Delivered";case"cancelled":return"Cancelled";case"refunded":return"Refunded";default:return e}}function D(e){if(!e)return"—";const t=new Date(e.includes("T")?e:`${e.replace(" ","T")}Z`);return Number.isNaN(t.getTime())?e:t.toLocaleString()}function I(e){return e.toLowerCase().trim().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"").slice(0,80)}const g=document.querySelector("#admin-root"),n={tab:"dashboard",products:[],productQuery:"",editor:null,settings:null,savedKeys:[],orders:[],subscribers:[],stats:null,users:[],categories:[],categoryEditor:null,gateMode:"signin",gateStatus:null};function m(){var r;if(!g)return;if(!C()||!k()){g.innerHTML=ee(n.gateStatus,n.gateMode,n.gateError),Ee();return}const e=B(),t=[e==null?void 0:e.firstName,e==null?void 0:e.lastName].filter(Boolean).join(" ")||(e==null?void 0:e.email)||"Admin";g.innerHTML=re(n.tab,t),qe();const a=g.querySelector("[data-panel]");if(a){if(n.editor){a.innerHTML=le(n.editor.form,n.editor.isNew),Me(a),n.editor.matrixBuilt&&Y(a),ke(a);return}if(n.categoryEditor){a.innerHTML=he(n.categoryEditor.form,n.categoryEditor.isNew),He(a);return}switch(n.tab){case"dashboard":a.innerHTML=n.stats?ie(n.stats)+ne(n.users,(r=B())==null?void 0:r.id):'<p class="admin-loading">Loading…</p>',Te(a);break;case"products":a.innerHTML=n.products.length?R(n.products,n.productQuery):'<p class="admin-loading">Loading…</p>',j(a);break;case"categories":a.innerHTML=ge(n.categories),Fe(a);break;case"content":a.innerHTML=n.settings?ye(n.settings,n.savedKeys):'<p class="admin-loading">Loading…</p>',De(a);break;case"orders":a.innerHTML=n.orders.length?ve(n.orders):'<p class="admin-loading">Loading…</p>',Ue(a);break;case"subscribers":a.innerHTML=we(n.subscribers),Ge(a);break}}}function U(e){const t=g==null?void 0:g.querySelector("[data-panel]");t&&(t.innerHTML=e)}async function $(e){try{switch(e){case"dashboard":[n.stats,n.users]=await Promise.all([h.admin.stats(),h.admin.users().catch(t=>(console.warn("Could not load the team list:",t),[]))]);break;case"products":n.products=await h.admin.products();break;case"categories":n.categories=await h.admin.categories();break;case"content":{const t=await h.admin.settings();n.settings=t.settings;break}case"orders":n.orders=await h.admin.orders();break;case"subscribers":n.subscribers=await h.admin.subscribers();break}}catch(t){console.error(`Could not load the ${e} tab:`,t),c(b(t,"Could not load that section.")),U('<p class="admin-empty">Could not load this section. Try again.</p>');return}m()}async function ke(e){const t=e.querySelector("#category-options");if(t)try{const a=await h.products.categories();t.innerHTML=a.map(r=>`<option value="${l(r.name)}"></option>`).join("")}catch{}}function Ee(){var a,r;const e=g==null?void 0:g.querySelector("[data-gate-form]");e==null||e.addEventListener("submit",i=>void Ce(i,e)),(a=g==null?void 0:g.querySelector("[data-gate-create]"))==null||a.addEventListener("click",()=>{n.gateMode="create",n.gateError=void 0,m()}),(r=g==null?void 0:g.querySelector("[data-gate-back]"))==null||r.addEventListener("click",()=>{n.gateMode="signin",n.gateError=void 0,m()});const t=g==null?void 0:g.querySelector("[data-create-admin-form]");t==null||t.addEventListener("submit",i=>void xe(i,t))}async function Le(){try{n.gateStatus=await h.auth.adminSetup()}catch(e){console.warn("Could not read the admin setup status:",e),n.gateStatus=null}}async function xe(e,t){e.preventDefault();const a=new FormData(t),r=String(a.get("email")??"").trim(),i=String(a.get("password")??""),s=String(a.get("setupKey")??"").trim(),o=t.querySelector('button[type="submit"]');if(!r||!i){n.gateError="Enter an email and a password.",m();return}if(i.length<8){n.gateError="Your password must be at least 8 characters.",m();return}o&&(o.disabled=!0);try{const u=await J({email:r,password:i,firstName:String(a.get("firstName")??"").trim()||void 0,lastName:String(a.get("lastName")??"").trim()||void 0,setupKey:s||void 0});if(!k()){n.gateError="That account was created but did not receive admin access.",m();return}c(`Welcome, ${u.firstName||u.email} — you have full admin access.`),n.gateError=void 0,n.gateMode="signin",n.tab="dashboard",m(),await $("dashboard")}catch(u){n.gateError=b(u,"Could not create the admin account."),m()}}async function Ce(e,t){e.preventDefault();const a=new FormData(t),r=String(a.get("email")??"").trim(),i=String(a.get("password")??""),s=t.querySelector('button[type="submit"]');if(!r||!i){n.gateError="Enter your email and password.",m();return}s&&(s.disabled=!0);try{if(await X(r,i),!k()){M(),n.gateError="That account does not have admin access.",m();return}n.gateError=void 0,n.tab="dashboard",m(),await $("dashboard")}catch(o){n.gateError=b(o,"Sign in failed. Please try again."),m()}}function qe(){var e;g==null||g.querySelectorAll("[data-tab]").forEach(t=>{t.addEventListener("click",()=>{const a=t.dataset.tab;a===n.tab&&!n.editor||(n.tab=a,n.editor=null,n.categoryEditor=null,n.savedKeys=[],m(),$(a))})}),(e=g==null?void 0:g.querySelector("[data-admin-sign-out]"))==null||e.addEventListener("click",()=>{M(),c("Signed out of the admin panel."),m()})}function Te(e){e.querySelectorAll("[data-edit-product]").forEach(t=>{t.addEventListener("click",()=>void K(t.dataset.editProduct??""))}),e.querySelectorAll("[data-set-role]").forEach(t=>{t.addEventListener("click",()=>void Ae(Number(t.dataset.setRole),t.dataset.role??"customer",t))})}async function Ae(e,t,a){if(!Number.isFinite(e))return;const r=n.users.find(i=>i.id===e);if(!(t==="customer"&&r&&!window.confirm(`Remove admin access for ${r.email}?

They will lose access to this panel immediately.`))){a.disabled=!0;try{const i=await h.admin.setUserRole(e,t);c(i.message),n.users=await h.admin.users(),m()}catch(i){a.disabled=!1,c(b(i,"Could not change that account."))}}}function j(e){var a;const t=e.querySelector("[data-product-search]");t==null||t.addEventListener("input",()=>{n.productQuery=t.value;const r=e,i=t.selectionStart;r.innerHTML=R(n.products,n.productQuery),j(r);const s=r.querySelector("[data-product-search]");s==null||s.focus(),i!=null&&(s==null||s.setSelectionRange(i,i))}),(a=e.querySelector("[data-new-product]"))==null||a.addEventListener("click",()=>{n.editor={form:oe(),isNew:!0,sizes:[],colors:[],variantStock:{},matrixBuilt:!1},m()}),e.querySelectorAll("[data-edit-product]").forEach(r=>{r.addEventListener("click",()=>void K(r.dataset.editProduct??""))}),e.querySelectorAll("[data-delete-product]").forEach(r=>{r.addEventListener("click",()=>void Pe(r.dataset.deleteProduct??"",e))}),e.querySelectorAll("[data-toggle]").forEach(r=>{r.addEventListener("change",()=>void Ne(r.dataset.id??"",r.dataset.toggle??"",r.checked,r))})}async function Ne(e,t,a,r){if(!(!e||t!=="published"&&t!=="featured")){r.disabled=!0;try{const i=await h.admin.saveProduct({id:e,[t]:a}),s=n.products.findIndex(o=>o.id===e);s>=0&&(n.products[s]=i),c(t==="published"?a?`${i.name} is now live on the site.`:`${i.name} is hidden from the site.`:a?`${i.name} is featured on the homepage.`:`${i.name} is no longer featured.`),n.stats=null}catch(i){r.checked=!a,c(b(i,"Could not save that change."))}finally{r.disabled=!1}}}async function Pe(e,t){const a=n.products.find(i=>i.id===e);if(!(!a||!window.confirm(`Delete “${a.name}”?

This cannot be undone. Products that appear in past orders cannot be deleted — hide them instead.`)))try{await h.admin.deleteProduct(e),n.products=n.products.filter(i=>i.id!==e),n.stats=null,c(`${a.name} was deleted.`),U(R(n.products,n.productQuery)),j(t)}catch(i){c(b(i,"Could not delete that product."))}}async function K(e){const t=n.products.find(s=>s.id===e);if(!t){c("That product is no longer in the list.");return}let a=[],r=[];const i={};try{const s=await h.products.variants(e);a=O(s.map(o=>o.size)),r=O(s.map(o=>o.color)),s.forEach(o=>{o.size&&o.color&&(i[`${o.size}|${o.color}`]=Number(o.stock))})}catch(s){console.warn("Could not load variants:",s)}n.editor={form:de(t,a,r),isNew:!1,sizes:a,colors:r,variantStock:i,matrixBuilt:a.length>0&&r.length>0},m()}function O(e){return[...new Set(e.filter(t=>!!t))]}function Me(e){var u,y,S,E;const t=e.querySelector("[data-product-form]");if(!t)return;const a=t.querySelector('input[name="name"]'),r=t.querySelector('input[name="id"]');(u=n.editor)!=null&&u.isNew&&(a==null||a.addEventListener("input",()=>{r&&!r.dataset.touched&&(r.value=I(a.value))}),r==null||r.addEventListener("input",()=>{r.dataset.touched="true"}));const i=t.querySelector("[data-image-input]"),s=t.querySelector("[data-image-preview]"),o=t.querySelector("[data-image-upload]");i==null||i.addEventListener("input",()=>{if(!s)return;const p=i.value.trim();s.src=p,s.hidden=!p}),o==null||o.addEventListener("change",()=>void N(o,p=>{i&&(i.value=p),s&&(s.src=p,s.hidden=!1)})),(y=e.querySelector("[data-gallery-add]"))==null||y.addEventListener("click",()=>{const p=e.querySelector("[data-gallery-input]"),f=p==null?void 0:p.value.trim();if(!f){c("Enter an image URL first.");return}H(e,f),p&&(p.value="")}),(S=e.querySelector("[data-gallery-upload]"))==null||S.addEventListener("change",p=>{const f=p.target;N(f,A=>H(e,A))}),e.querySelectorAll("[data-gallery-remove]").forEach(p=>{p.addEventListener("click",()=>{var f;(f=p.closest("[data-gallery-item]"))==null||f.remove(),G(e)})}),(E=e.querySelector("[data-build-matrix]"))==null||E.addEventListener("click",()=>{je(e)}),e.querySelectorAll("[data-cancel-product]").forEach(p=>{p.addEventListener("click",()=>{n.editor=null,m(),$("products")})}),t.addEventListener("submit",p=>void ze(p,t,e))}function H(e,t){var s,o;const a=e.querySelector("[data-gallery-list]");if(!a)return;const r=[...a.querySelectorAll('input[name="gallery"]')].map(u=>u.value);if(r.includes(t)){c("That image is already in the gallery.");return}if(r.length>=6){c("The gallery holds at most 6 images.");return}(s=a.querySelector(".admin-empty"))==null||s.remove();const i=document.createElement("div");i.className="gallery-item",i.dataset.galleryItem="",i.innerHTML=`
    <img src="${l(t)}" alt="" loading="lazy" decoding="async" />
    <input type="hidden" name="gallery" value="${l(t)}" />
    <button type="button" class="gallery-remove" data-gallery-remove aria-label="Remove image">×</button>
  `,(o=i.querySelector("[data-gallery-remove]"))==null||o.addEventListener("click",()=>{i.remove(),G(e)}),a.appendChild(i)}function G(e){const t=e.querySelector("[data-gallery-list]");t&&(t.querySelector("[data-gallery-item]")||(t.innerHTML='<p class="admin-empty">No extra images yet.</p>'))}async function N(e,t){var r;const a=(r=e.files)==null?void 0:r[0];if(a){if(!/^image\/(png|jpeg|webp|gif|avif)$/.test(a.type)){c("Use a PNG, JPEG, WebP, GIF or AVIF image."),e.value="";return}if(a.size>5*1024*1024){c("Images must be under 5 MB."),e.value="";return}try{c("Uploading…");const{url:i}=await h.admin.uploadImage(a);t(i),c("Image uploaded.")}catch(i){c(b(i,"Upload failed."))}finally{e.value=""}}}function Re(e){return[...e.querySelectorAll(".variant-stock")].map(t=>({size:t.dataset.size??"",color:t.dataset.color??"",stock:Math.max(0,Number(t.value)||0)}))}function je(e){var i,s;if(!n.editor)return;const t=P(((i=e.querySelector("[data-variant-sizes]"))==null?void 0:i.value)??""),a=P(((s=e.querySelector("[data-variant-colors]"))==null?void 0:s.value)??""),r={};e.querySelectorAll(".variant-stock").forEach(o=>{const u=`${o.dataset.size}|${o.dataset.color}`;r[u]=Number(o.value)||0}),n.editor.sizes=t,n.editor.colors=a,n.editor.variantStock={...n.editor.variantStock,...r},n.editor.matrixBuilt=!0,Y(e)}function P(e){return e.split(",").map(t=>t.trim()).filter(Boolean)}function Y(e){if(!n.editor)return;const t=e.querySelector("[data-variant-matrix]");t&&(t.innerHTML=ue(n.editor.sizes,n.editor.colors,n.editor.variantStock))}async function ze(e,t,a){var z,F;if(e.preventDefault(),!n.editor)return;const r=t.querySelector("[data-product-error]"),i=t.querySelector('button[type="submit"]'),s=new FormData(t),o=String(s.get("id")??"").trim(),u=String(s.get("name")??"").trim(),y=String(s.get("price")??"").trim();if(r&&(r.hidden=!0),!u)return L(r,"A product needs a name.");if(!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(o))return L(r,"The slug must be lowercase letters, numbers and dashes.");const S=Number(y);if(!Number.isFinite(S)||S<0)return L(r,"Enter a valid price.");const E=String(s.get("old_price")??"").trim(),p=E===""?null:Number(E);if(p!==null&&(!Number.isFinite(p)||p<0))return L(r,"The sale price must be a number.");const f=[...t.querySelectorAll('input[name="gallery"]')].map(w=>w.value),A={id:o,name:u,price:S,old_price:p,image:String(s.get("image")??"").trim(),description:String(s.get("description")??"").trim(),features:String(s.get("features")??"").split(`
`).map(w=>w.trim()).filter(Boolean),rating:String(s.get("rating")??"").trim()||null,reviews:String(s.get("reviews")??"").trim()||null,category:String(s.get("category")??"").trim()||null,stock:Math.max(0,Number(s.get("stock"))||0),gallery:f,published:((z=t.querySelector('input[name="published"]'))==null?void 0:z.checked)??!0,featured:((F=t.querySelector('input[name="featured"]'))==null?void 0:F.checked)??!1};i&&(i.disabled=!0);try{await h.admin.saveProduct(A);const w=n.editor.matrixBuilt?Re(a):[];w.length&&await h.admin.replaceVariants(o,w),c(n.editor.isNew?`${u} was created.`:`${u} was saved.`),n.editor=null,n.stats=null,T(!0),m(),await $("products")}catch(w){L(r,b(w,"Could not save that product.")),i&&(i.disabled=!1)}}function L(e,t){e?(e.textContent=t,e.hidden=!1):c(t)}function Fe(e){var t;(t=e.querySelector("[data-new-category]"))==null||t.addEventListener("click",()=>{n.categoryEditor={form:me(),isNew:!0},m()}),e.querySelectorAll("[data-edit-category]").forEach(a=>{a.addEventListener("click",()=>{const r=Number(a.dataset.editCategory),i=n.categories.find(s=>s.id===r);i&&(n.categoryEditor={form:pe(i),isNew:!1},m())})}),e.querySelectorAll("[data-delete-category]").forEach(a=>{a.addEventListener("click",()=>void Oe(Number(a.dataset.deleteCategory)))}),e.querySelectorAll("[data-toggle-category]").forEach(a=>{a.addEventListener("change",()=>void Be(Number(a.dataset.toggleCategory),a.checked,a))})}async function Be(e,t,a){if(Number.isFinite(e)){a.disabled=!0;try{const r=await h.admin.updateCategory(e,{published:t});n.categories=n.categories.map(i=>i.id===e?r:i),T(!0),c(t?`${r.name} is live on the site.`:`${r.name} is hidden from tiles, filters and navigation.`)}catch(r){a.checked=!t,c(b(r,"Could not save that change."))}finally{a.disabled=!1}}}async function Oe(e){const t=n.categories.find(a=>a.id===e);if(t&&window.confirm(`Delete the "${t.name}" collection?

Categories that still contain products cannot be deleted — hide them instead.`))try{await h.admin.deleteCategory(e),n.categories=n.categories.filter(a=>a.id!==e),T(!0),c(`${t.name} was deleted.`),m()}catch(a){c(b(a,"Could not delete that category."))}}function He(e){var i,s;const t=e.querySelector("[data-category-form]");if(!t)return;if((i=n.categoryEditor)!=null&&i.isNew){const o=t.querySelector('input[name="name"]'),u=t.querySelector('input[name="slug"]');o==null||o.addEventListener("input",()=>{u&&!u.dataset.touched&&(u.value=I(o.value))}),u==null||u.addEventListener("input",()=>{u.dataset.touched="true"})}const a=t.querySelector("[data-category-image-input]"),r=e.querySelector("[data-category-preview]");a==null||a.addEventListener("input",()=>{if(!r)return;const o=a.value.trim();r.src=o,r.hidden=!o}),(s=e.querySelector("[data-category-upload]"))==null||s.addEventListener("change",o=>{const u=o.target;N(u,y=>{a&&(a.value=y),r&&(r.src=y,r.hidden=!1)})}),e.querySelectorAll("[data-cancel-category]").forEach(o=>{o.addEventListener("click",()=>{n.categoryEditor=null,m(),$("categories")})}),t.addEventListener("submit",o=>void _e(o,t))}async function _e(e,t){var u;if(e.preventDefault(),!n.categoryEditor)return;const a=t.querySelector("[data-category-error]"),r=t.querySelector('button[type="submit"]'),i=new FormData(t),s=String(i.get("name")??"").trim();if(a&&(a.hidden=!0),!s){a&&(a.textContent="A category needs a name.",a.hidden=!1);return}const o={name:s,slug:String(i.get("slug")??"").trim()||void 0,description:String(i.get("description")??"").trim()||void 0,image:String(i.get("image")??"").trim()||null,sortOrder:String(i.get("sortOrder")??"").trim()===""?void 0:Number(i.get("sortOrder")),published:((u=t.querySelector('input[name="published"]'))==null?void 0:u.checked)??!0};r&&(r.disabled=!0);try{const y=n.categoryEditor.isNew?await h.admin.createCategory(o):await h.admin.updateCategory(n.categoryEditor.form.id??0,o);c(n.categoryEditor.isNew?`${y.name} created.`:`${y.name} saved.`),n.categoryEditor=null,n.stats=null,T(!0),m(),await $("categories")}catch(y){a&&(a.textContent=b(y,"Could not save that category."),a.hidden=!1),r&&(r.disabled=!1)}}function De(e){var a;const t=e.querySelector("[data-settings-form]");t==null||t.addEventListener("submit",r=>void Ie(r,t)),e.querySelectorAll("[data-reset-group]").forEach(r=>{r.addEventListener("click",()=>void _(P(r.dataset.resetGroup??""),r))}),(a=e.querySelector("[data-reset-all-settings]"))==null||a.addEventListener("click",()=>{window.confirm("Reset every homepage field back to its default?")&&_(void 0)})}async function Ie(e,t){e.preventDefault();const a=t.querySelector("[data-settings-error]"),r=t.querySelector('button[type="submit"]');a&&(a.hidden=!0);const i={};new FormData(t).forEach((s,o)=>{i[o]=String(s)}),r&&(r.disabled=!0);try{const s=await h.admin.saveSettings(i);n.settings=s.settings,n.savedKeys=s.applied,c(`Saved ${s.applied.length} field${s.applied.length===1?"":"s"}.`),m()}catch(s){a&&(a.textContent=b(s,"Could not save your changes."),a.hidden=!1),r&&(r.disabled=!1)}}async function _(e,t){t&&(t.disabled=!0);try{const a=await h.admin.resetSettings(e);n.settings=a.settings,n.savedKeys=[],c(`Reset ${a.reset.length} field${a.reset.length===1?"":"s"}.`),m()}catch(a){c(b(a,"Could not reset those fields.")),t&&(t.disabled=!1)}}function Ue(e){e.querySelectorAll("[data-order-status]").forEach(t=>{t.addEventListener("change",()=>void Ke(t.dataset.id??"",t.value,t))})}async function Ke(e,t,a){if(e){a.disabled=!0;try{const r=await h.admin.setOrderStatus(e,t),i=n.orders.findIndex(s=>s.id===e);i>=0&&(n.orders[i]={...n.orders[i],status:r.status}),n.stats=null,c(`${e} marked as ${t.replace("_"," ")}.`)}catch(r){c(b(r,"Could not update that order.")),await $("orders");return}finally{a.disabled=!1}}}function Ge(e){var t;(t=e.querySelector("[data-copy-emails]"))==null||t.addEventListener("click",async()=>{const a=n.subscribers.map(r=>r.email).join(`
`);try{await navigator.clipboard.writeText(a),c(`Copied ${n.subscribers.length} email addresses.`)}catch{c("Your browser blocked the clipboard — select the text box instead.")}})}function b(e,t){var a,r;if(e instanceof V){if(e.status===403)return e.serverMessage??"Your account does not have admin access.";if(e.status===401)return"Your session expired. Please sign in again.";if(e.status===409)return e.serverMessage??"That account already exists.";const i=(r=(a=e.data)==null?void 0:a.errors)==null?void 0:r.fieldErrors;if(i){const[s,o]=Object.entries(i)[0]??[];if(s&&(o!=null&&o.length))return`${s}: ${o[0]}`}return e.serverMessage??t}return t}async function Ye(){var t;await W();const e=window.location.hash.replace("#","");e&&["dashboard","products","content","orders","subscribers"].includes(e)&&(n.tab=e),C()&&!k()&&(n.gateError="That account does not have admin access. Sign in with an admin account.",M()),(!C()||!k())&&(await Le(),(t=n.gateStatus)!=null&&t.firstRun&&n.gateStatus.canCreateAdmin&&(n.gateMode="create")),m(),C()&&k()&&await $(n.tab)}Q(()=>void Ye());
