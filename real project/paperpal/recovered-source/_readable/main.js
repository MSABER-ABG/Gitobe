"use strict";
(() => {
  var gt = ["https://businessapp.b2b.tp-staging.com", "https://businessapp.b2b.trustpilot.com", "https://widgets-businessapp.b2b.tp-local.com"], F = gt.map((e) => new URL(e).hostname), de = ["5400267300006400057a0113", "556727b40000ff00057fbace", "6836dae0f4a0b8380b1725dc", "679766b3acd943575fb6b6f3", "691f0063155049d3d99cce0f"];
  var pe = { ALLOWED_CHARS: /^[a-zA-Z0-9_\-\.]+$/ };
  function me(e) {
    let t = W(e, "template-id"), i = W(e, "businessunit-id"), r = W(e, "locale"), s = e.getAttribute("style-width"), o = e.getAttribute("host-bypass") === "true", a = Lt(e);
    return { templateId: t, businessUnitId: i, locale: r, styleSize: wt(e), borderType: vt(e), background: bt(e), hasAnimatedStars: yt(e), styleWidth: s, hostBypass: o, ...a && { tags: a } };
  }
  function W(e, t) {
    let i = e.getAttribute(t);
    if (!i) throw new Error(`Required attribute '${t}' is missing`);
    return i;
  }
  function wt(e) {
    let t = e.getAttribute("style-size");
    return ["XS", "S", "M", "L", "XL"].includes(t) ? t : "M";
  }
  function vt(e) {
    let t = e.getAttribute("border-type");
    return ["no-border", "shadow", "outline"].includes(t) ? t : "no-border";
  }
  function bt(e) {
    let t = e.getAttribute("background");
    return ["light", "dark", "glass"].includes(t) ? t : "light";
  }
  function yt(e) {
    let t = e.getAttribute("has-animated-stars");
    return t !== null ? t === "true" : true;
  }
  function Lt(e) {
    let t = e.getAttribute("tags");
    if (!t || t.trim() === "") return null;
    let i = t.split(",").map((r) => r.trim()).filter((r) => r.length > 0).filter((r) => {
      let s = pe.ALLOWED_CHARS.test(r);
      return s || console.warn("[Trustpilot In-app review collector] Tag contains invalid characters and will be ignored. Valid characters are a-z, A-Z, 0-9, underscore, dash, and period."), s;
    });
    return i.length > 0 ? i.join(",") : null;
  }
  var he = '@keyframes star-fade-in{0%{opacity:.2}to{opacity:1}}@keyframes placeHolderShimmer{0%{background-position:-468px 0}50%,to{background-position:468px 0}}a,abbr,acronym,address,applet,article,aside,audio,b,big,blockquote,canvas,caption,center,cite,code,dd,del,details,dfn,div,dl,dt,em,embed,fieldset,figcaption,figure,footer,form,h1,h2,h3,h4,h5,h6,header,hgroup,html,i,iframe,ins,kbd,label,legend,li,mark,menu,nav,object,ol,output,p,pre,q,ruby,s,samp,section,small,span,strike,strong,sub,summary,sup,table,tbody,td,tfoot,th,thead,time,tr,tt,u,ul,var,video{border:0;font:inherit;font-size:100%;margin:0;padding:0;vertical-align:baseline}.bold-underline,body{font-family:"Helvetica Neue","Helvetica","Arial","sans-serif"}body,img{font:inherit;margin:0;padding:0;vertical-align:baseline}body{border:0;font-size:12px;color:#191919;height:100%;line-height:1;min-width:100%;overflow:hidden;width:1px}img{font-size:100%}article,aside,details,figcaption,figure,footer,header,hgroup,menu,nav,section{display:block}ol,ul{list-style:none}blockquote,q{quotes:none}blockquote::after,blockquote::before,q::after,q::before{content:none}table{border-collapse:collapse;border-spacing:0}b,strong{font-weight:700}.bold-underline{font-weight:500}@media all and (-ms-high-contrast:none),(-ms-high-contrast:active){.bold-underline{font-weight:600}}*,::after,::before{box-sizing:border-box}#fallback-logo,.hidden{display:none}.tp-widget-fallback,.tp-widget-loader{left:50%;position:absolute;top:50%;transform:translate(-50%,-50%)}.no-svg #fallback-logo{display:inline-block}.tp-widget-wrapper{height:100%;margin:0 auto;max-width:750px;position:relative}@media screen and (min-width:750px){.tp-widget-wrapper--fullwidth{max-width:100%}.tp-widget-wrapper--fullwidth .tp-widget-attributes-scores-wrapper{border-bottom:1px solid #d6d6d6;display:grid;grid-template-columns:1fr 1fr;grid-gap:16px}.tp-widget-wrapper--fullwidth .tp-widget-attributes-scores-wrapper .tp-widget-attributes,.tp-widget-wrapper--fullwidth .tp-widget-attributes-scores-wrapper .tp-widget-scores{border-bottom:none}.tp-widget-wrapper--fullwidth .tp-widget-attributes-scores-wrapper .tp-widget-scores{grid-row:1}}.tp-stars .tp-star__canvas,.tp-stars .tp-star__canvas--half{fill:#dcdce6}.tp-stars .tp-star__shape{fill:#fff}.tp-stars--1 .tp-star:nth-of-type(-n+1) .tp-star__canvas,.tp-stars--1 .tp-star:nth-of-type(-n+1) .tp-star__canvas--half{fill:#ff3722}.tp-stars--2 .tp-star:nth-of-type(-n+2) .tp-star__canvas,.tp-stars--2 .tp-star:nth-of-type(-n+2) .tp-star__canvas--half{fill:#ff8622}.tp-stars--3 .tp-star:nth-of-type(-n+3) .tp-star__canvas,.tp-stars--3 .tp-star:nth-of-type(-n+3) .tp-star__canvas--half{fill:#ffce00}.tp-stars--4 .tp-star:nth-of-type(-n+4) .tp-star__canvas,.tp-stars--4 .tp-star:nth-of-type(-n+4) .tp-star__canvas--half{fill:#73cf11}.tp-stars--5 .tp-star:nth-of-type(-n+5) .tp-star__canvas,.tp-stars--5 .tp-star:nth-of-type(-n+5) .tp-star__canvas--half{fill:#00b67a}.tp-stars--1--half .tp-star:nth-of-type(-n+2) .tp-star__canvas--half{fill:#ff3722}.tp-stars--2--half .tp-star:nth-of-type(-n+3) .tp-star__canvas--half{fill:#ff8622}.tp-stars--3--half .tp-star:nth-of-type(-n+4) .tp-star__canvas--half{fill:#ffce00}.tp-stars--4--half .tp-star:nth-of-type(-n+4) .tp-star__canvas,.tp-stars--4--half .tp-star:nth-of-type(-n+4) .tp-star__canvas--half,.tp-stars--4--half .tp-star:nth-of-type(-n+5) .tp-star__canvas--half{fill:#00b67a}.tp-widget-fallback,.tp-widget-loader{max-width:50%;text-align:center;width:400vh}.tp-widget-fallback svg,.tp-widget-loader svg{width:100%}@media screen and (min-width:400px){.tp-widget-fallback,.tp-widget-loader{max-width:200px}}.tp-widget-loader--loaded{opacity:0}.bold-underline{border-bottom:1px solid rgba(25,25,25,.6)}.bold-underline:hover{border-color:#191919}.dark,.dark a{color:#fff}.dark .bold-underline:not(.bold-underline--single-theme){border-color:rgba(255,255,255,.6)}.dark .bold-underline:not(.bold-underline--single-theme):hover{border-color:#fff}.dark .tp-logo__text{fill:#fff}.dark .tp-widget-loader .tp-logo__text{fill:#191919}.sr-only:not(:focus):not(:active){clip:rect(0 0 0 0);clip-path:inset(50%);height:1px;overflow:hidden;position:absolute;white-space:nowrap;width:1px}html{height:100%;overflow:hidden}img{border:0}svg{display:block}a{color:#191919;text-decoration:none}.trustpilot-widget,svg{width:100%}.tp-widget-verified-review-collector{display:flex;flex-direction:column;padding:24px;background-color:#fffffe;border-radius:16px;height:124px;font-family:"Trustpilot Sans",Arial,sans-serif}.tp-widget-verified-review-collector--centered{align-items:center;justify-content:center;width:100%}.tp-widget-verified-review-collector.shadow{box-shadow:0 1px 2px 0 rgba(28,28,28,.1),0 2px 4px 0 rgba(106,106,103,.1),0 4px 8px 0 rgba(106,106,103,.1)}.tp-widget-verified-review-collector.outline{border:1px solid #dcd6d1}.tp-widget-verified-review-collector.light{background:#fff}.tp-widget-verified-review-collector.dark{background-color:#262627}.tp-widget-verified-review-collector.dark .tp-widget-reviewus{color:#dcd6d1}.tp-widget-verified-review-collector.glass{background:linear-gradient(108.49deg,rgba(255,255,255,.3019607843) 26.23%,rgba(153,153,153,.2) 91.47%)}.tp-summary-signals,.tp-widget-verified-review-collector .tp-summary-wrapper{display:flex;align-items:center;justify-content:center;width:100%}.tp-summary-signals{flex-direction:row;margin-bottom:12px;gap:4px}.tp-widget-reviewus{font-size:18px;color:#2d2f29;text-align:center;font-style:normal;font-weight:700}.tp-widget--hidden{display:none}.tp-stars{height:16px;width:84px}.tp-widget-wrapper--xs{max-width:258px}.tp-widget-wrapper--xs .tp-widget-reviewus{font-size:17px}.tp-widget-wrapper--xs .tp-widget-verified-review-collector{padding:24px}.tp-widget-wrapper--s{max-width:360px}.tp-widget-wrapper--s .tp-verified-widget-star-svg{width:32px;height:32px}.tp-widget-wrapper--s .tp-widget-reviewus{font-size:16px}.tp-widget-wrapper--m{max-width:447px}.tp-widget-wrapper--l,.tp-widget-wrapper--xl{max-width:564px}.tp-widget-interactive-stars{justify-content:center;height:40.5px}.tp-widget-interactive-stars-image{max-width:100%}.tp-widget-interactive-stars-container{position:relative;max-width:216px;height:40.5px}.tp-widget-interactive-stars-list{display:flex;flex-wrap:nowrap;gap:3.37px;position:absolute;top:0;left:0;height:40.5px;width:100%}.tp-widget-interactive-stars-item{width:40.5px;height:40.5px}.tp-widget-stars-animation{width:216px}.tp-widget-interactive-stars--hidden{display:none}.tp-widget-animated-stars{display:flex;gap:4px}.tp-verified-review-star--animated .tp-verified-review-star-group{opacity:0;transform-origin:center center;animation:star-fade-in .2s linear forwards}.tp-verified-review-star--animated .tp-verified-review-star-group:nth-child(1){animation-delay:0s}.tp-verified-review-star--animated .tp-verified-review-star-group:nth-child(2){animation-delay:.2s}.tp-verified-review-star--animated .tp-verified-review-star-group:nth-child(3){animation-delay:.4s}.tp-verified-review-star--animated .tp-verified-review-star-group:nth-child(4){animation-delay:.6s}.tp-verified-review-star--animated .tp-verified-review-star-group:nth-child(5){animation-delay:.8s}.tp-widget-reviews--placeholder{opacity:.5;top:0;transition:opacity .6s ease;width:100%;z-index:10;height:126px}.tp-widget-reviews--placeholder .tp-widget-review__placeholder{animation-duration:2s;animation-fill-mode:forwards;animation-iteration-count:infinite;animation-name:placeHolderShimmer;animation-timing-function:linear;background:linear-gradient(to right,#f8f9fa 8%,#d6d6d6 18%,#f8f9fa 33%);background-size:800px 10px;height:10px;margin-top:10px}.tp-widget-reviews--placeholder .tp-widget-review--placeholder{width:100%}.tp-widget-fallback-container{margin:0 auto;max-width:750px;display:flex;justify-content:center}.tp-widget-verified-review-collector-fallback{background-color:#fff;border:1px solid #00b67a;border-radius:2px;display:inline-block;font-size:0;font-family:"Trustpilot Sans",Arial,sans-serif;display:flex;align-items:center;justify-content:center}.tp-widget-logo{margin:0 auto;width:50px}@media screen and (min-width:180px){.tp-widget-verified-review-collector-fallback{padding:8px 6px}.tp-widget-reviewus--fallback{font-size:12px}.tp-widget-logo{width:80px}}@media screen and (min-width:220px){.tp-widget-reviewus--fallback{font-size:14px;margin-right:4px}}@media screen and (min-width:350px){.tp-widget-verified-review-collector-fallback{padding:16px}.tp-widget-reviewus--fallback{font-size:16px;margin-right:6px}}.tp-widget-interactive-stars{display:flex;flex-direction:row;align-items:center}#tp-verified-widget-stars-radiogroup{display:flex;flex-direction:row;gap:4px}.tp-verified-widget-star-radio{display:inline-flex;align-items:center;justify-content:center;cursor:pointer;outline:0}.tp-verified-widget-star-svg{display:block;width:40px;height:40px}.tp-verified-widget-star-focused{outline:2px solid #00b67a;outline-offset:2px;box-shadow:0 0 0 2px rgba(0,182,122,.2);border-radius:4px}';
  function v(e, t, i) {
    e && (e.addEventListener ? e.addEventListener(t, i) : e.attachEvent(`on${t}`, function(r) {
      r = r || window.event, r.preventDefault = r.preventDefault || function() {
        r.returnValue = false;
      }, r.stopPropagation = r.stopPropagation || function() {
        r.cancelBubble = true;
      }, i.call(e, r);
    }));
  }
  var k = (e) => (typeof e == "string" && (e = e.replaceAll(">", ""), e = e.replaceAll("<", ""), e = e.replaceAll('"', "")), e), ve = (e) => typeof e != "string" ? e : e.replace(/(<\/?(?:p|b|i|li|ul|a|strong)\/?>)|(?:<\/?.*?\/?>)/gi, "$1");
  function z(e, t, i = true) {
    e ? e.innerHTML = i ? ve(t) : t : console.warn("Attempting to set HTML content on missing element");
  }
  var be = (e) => {
    let t = [];
    for (; e > 0; ) t.push(t.length), e--;
    return t;
  };
  var ye = (e) => {
    document.documentElement.setAttribute("lang", e);
  }, I = (e) => typeof e == "string" && /^#(?:[\da-fA-F]{3}){1,2}$/.test(e) ? e : null;
  var Et = window.parent, G = [];
  var j = null, Le = [];
  function xe(e) {
    j ? (e.widgetId = j, e = JSON.stringify(e), Et.postMessage(e, "*")) : G.push(e);
  }
  function It() {
    for (; G.length; ) xe(G.pop());
  }
  v(window, "message", function(e) {
    if (typeof e.data != "string") return;
    let t;
    try {
      t = { data: JSON.parse(e.data) };
    } catch {
      return;
    }
    if (t.data.command === "setId") j = t.data.widgetId, It();
    else for (let i = 0; i < Le.length; i++) {
      let r = Le[i];
      r(t);
    }
  });
  var u = (e, t, i = {}) => {
    let r = Object.keys(i).reduce((s, o) => (s[o] = k(i[o]), o === "color" && (s[o] = I(s[o])), s), {});
    return `
    <div style="position: relative; height: 0; width: 100%; padding: 0; padding-bottom: ${e.height / e.width * 100}%;">
      ${t(e, r)}
    </div>
  `;
  }, h = 'style="position: absolute; height: 100%; width: 100%; left: 0; top: 0;"';
  var Tt = (e) => {
    let t = `trustpilotLogo-${Math.random().toString(36).substring(2)}`;
    return `
    <svg role="img" viewBox="0 0 ${e.width} ${e.height}" aria-labelledby="${t}"  width="${e.width}" height="${e.height}" xmlns="http://www.w3.org/2000/svg" ${h}>
      <title id="${t}">Trustpilot</title>
      <path class="tp-logo__text" d="M33.074774 11.07005H45.81806v2.364196h-5.010656v13.290316h-2.755306V13.434246h-4.988435V11.07005h.01111zm12.198892 4.319629h2.355341v2.187433h.04444c.077771-.309334.222203-.60762.433295-.894859.211092-.287239.466624-.56343.766597-.79543.299972-.243048.633276-.430858.999909-.585525.366633-.14362.744377-.220953 1.12212-.220953.288863 0 .499955.011047.611056.022095.1111.011048.222202.033143.344413.04419v2.408387c-.177762-.033143-.355523-.055238-.544395-.077333-.188872-.022096-.366633-.033143-.544395-.033143-.422184 0-.822148.08838-1.199891.254096-.377744.165714-.699936.41981-.977689.740192-.277753.331429-.499955.729144-.666606 1.21524-.166652.486097-.244422 1.03848-.244422 1.668195v5.39125h-2.510883V15.38968h.01111zm18.220567 11.334883H61.02779v-1.579813h-.04444c-.311083.574477-.766597 1.02743-1.377653 1.369908-.611055.342477-1.233221.51924-1.866497.51924-1.499864 0-2.588654-.364573-3.25526-1.104765-.666606-.740193-.999909-1.856005-.999909-3.347437V15.38968h2.510883v6.948968c0 .994288.188872 1.701337.577725 2.1101.377744.408763.922139.618668 1.610965.618668.533285 0 .96658-.077333 1.322102-.243048.355524-.165714.644386-.37562.855478-.65181.222202-.265144.377744-.596574.477735-.972194.09999-.37562.144431-.784382.144431-1.226288v-6.573349h2.510883v11.323836zm4.27739-3.634675c.07777.729144.355522 1.237336.833257 1.535623.488844.287238 1.06657.441905 1.744286.441905.233312 0 .499954-.022095.799927-.055238.299973-.033143.588836-.110476.844368-.209905.266642-.099429.477734-.254096.655496-.452954.166652-.198857.244422-.452953.233312-.773335-.01111-.320381-.133321-.585525-.355523-.784382-.222202-.209906-.499955-.364573-.844368-.497144-.344413-.121525-.733267-.232-1.17767-.320382-.444405-.088381-.888809-.18781-1.344323-.287239-.466624-.099429-.922138-.232-1.355432-.37562-.433294-.14362-.822148-.342477-1.166561-.596573-.344413-.243048-.622166-.56343-.822148-.950097-.211092-.386668-.311083-.861716-.311083-1.436194 0-.618668.155542-1.12686.455515-1.54667.299972-.41981.688826-.75124 1.14434-1.005336.466624-.254095.97769-.430858 1.544304-.541334.566615-.099429 1.11101-.154667 1.622075-.154667.588836 0 1.15545.066286 1.688736.18781.533285.121524 1.02213.320381 1.455423.60762.433294.276191.788817.640764 1.07768 1.08267.288863.441905.466624.98324.544395 1.612955h-2.621984c-.122211-.596572-.388854-1.005335-.822148-1.204193-.433294-.209905-.933248-.309334-1.488753-.309334-.177762 0-.388854.011048-.633276.04419-.244422.033144-.466624.088382-.688826.165715-.211092.077334-.388854.198858-.544395.353525-.144432.154667-.222203.353525-.222203.60762 0 .309335.111101.552383.322193.740193.211092.18781.488845.342477.833258.475048.344413.121524.733267.232 1.177671.320382.444404.088381.899918.18781 1.366542.287239.455515.099429.899919.232 1.344323.37562.444404.14362.833257.342477 1.17767.596573.344414.254095.622166.56343.833258.93905.211092.37562.322193.850668.322193 1.40305 0 .673906-.155541 1.237336-.466624 1.712385-.311083.464001-.711047.850669-1.199891 1.137907-.488845.28724-1.04435.508192-1.644295.640764-.599946.132572-1.199891.198857-1.788727.198857-.722156 0-1.388762-.077333-1.999818-.243048-.611056-.165714-1.14434-.408763-1.588745-.729144-.444404-.33143-.799927-.740192-1.05546-1.226289-.255532-.486096-.388853-1.071621-.411073-1.745528h2.533103v-.022095zm8.288135-7.700208h1.899828v-3.402675h2.510883v3.402675h2.26646v1.867052h-2.26646v6.054109c0 .265143.01111.486096.03333.684954.02222.18781.07777.353524.155542.486096.07777.132572.199981.232.366633.298287.166651.066285.377743.099428.666606.099428.177762 0 .355523 0 .533285-.011047.177762-.011048.355523-.033143.533285-.077334v1.933338c-.277753.033143-.555505.055238-.811038.088381-.266642.033143-.533285.04419-.811037.04419-.666606 0-1.199891-.066285-1.599855-.18781-.399963-.121523-.722156-.309333-.944358-.552381-.233313-.243049-.377744-.541335-.466625-.905907-.07777-.364573-.13332-.784383-.144431-1.248384v-6.683825h-1.899827v-1.889147h-.02222zm8.454788 0h2.377562V16.9253h.04444c.355523-.662858.844368-1.12686 1.477644-1.414098.633276-.287239 1.310992-.430858 2.055369-.430858.899918 0 1.677625.154667 2.344231.475048.666606.309335 1.222111.740193 1.666515 1.292575.444405.552382.766597 1.193145.9888 1.92229.222202.729145.333303 1.513527.333303 2.3421 0 .762288-.099991 1.50248-.299973 2.20953-.199982.718096-.499955 1.347812-.899918 1.900194-.399964.552383-.911029.98324-1.533194 1.31467-.622166.33143-1.344323.497144-2.18869.497144-.366634 0-.733267-.033143-1.0999-.099429-.366634-.066286-.722157-.176762-1.05546-.320381-.333303-.14362-.655496-.33143-.933249-.56343-.288863-.232-.522175-.497144-.722157-.79543h-.04444v5.656393h-2.510883V15.38968zm8.77698 5.67849c0-.508193-.06666-1.005337-.199981-1.491433-.133321-.486096-.333303-.905907-.599946-1.281527-.266642-.37562-.599945-.673906-.988799-.894859-.399963-.220953-.855478-.342477-1.366542-.342477-1.05546 0-1.855387.364572-2.388672 1.093717-.533285.729144-.799928 1.701337-.799928 2.916578 0 .574478.066661 1.104764.211092 1.59086.144432.486097.344414.905908.633276 1.259432.277753.353525.611056.629716.99991.828574.388853.209905.844367.309334 1.355432.309334.577725 0 1.05546-.121524 1.455423-.353525.399964-.232.722157-.541335.97769-.905907.255531-.37562.444403-.79543.555504-1.270479.099991-.475049.155542-.961145.155542-1.458289zm4.432931-9.99812h2.510883v2.364197h-2.510883V11.07005zm0 4.31963h2.510883v11.334883h-2.510883V15.389679zm4.755124-4.31963h2.510883v15.654513h-2.510883V11.07005zm10.210184 15.963847c-.911029 0-1.722066-.154667-2.433113-.452953-.711046-.298287-1.310992-.718097-1.810946-1.237337-.488845-.530287-.866588-1.160002-1.12212-1.889147-.255533-.729144-.388854-1.535622-.388854-2.408386 0-.861716.133321-1.657147.388853-2.386291.255533-.729145.633276-1.35886 1.12212-1.889148.488845-.530287 1.0999-.93905 1.810947-1.237336.711047-.298286 1.522084-.452953 2.433113-.452953.911028 0 1.722066.154667 2.433112.452953.711047.298287 1.310992.718097 1.810947 1.237336.488844.530287.866588 1.160003 1.12212 1.889148.255532.729144.388854 1.524575.388854 2.38629 0 .872765-.133322 1.679243-.388854 2.408387-.255532.729145-.633276 1.35886-1.12212 1.889147-.488845.530287-1.0999.93905-1.810947 1.237337-.711046.298286-1.522084.452953-2.433112.452953zm0-1.977528c.555505 0 1.04435-.121524 1.455423-.353525.411074-.232.744377-.541335 1.01102-.916954.266642-.37562.455513-.806478.588835-1.281527.12221-.475049.188872-.961145.188872-1.45829 0-.486096-.066661-.961144-.188872-1.44724-.122211-.486097-.322193-.905907-.588836-1.281527-.266642-.37562-.599945-.673907-1.011019-.905907-.411074-.232-.899918-.353525-1.455423-.353525-.555505 0-1.04435.121524-1.455424.353525-.411073.232-.744376.541334-1.011019.905907-.266642.37562-.455514.79543-.588835 1.281526-.122211.486097-.188872.961145-.188872 1.447242 0 .497144.06666.98324.188872 1.458289.12221.475049.322193.905907.588835 1.281527.266643.37562.599946.684954 1.01102.916954.411073.243048.899918.353525 1.455423.353525zm6.4883-9.66669h1.899827v-3.402674h2.510883v3.402675h2.26646v1.867052h-2.26646v6.054109c0 .265143.01111.486096.03333.684954.02222.18781.07777.353524.155541.486096.077771.132572.199982.232.366634.298287.166651.066285.377743.099428.666606.099428.177762 0 .355523 0 .533285-.011047.177762-.011048.355523-.033143.533285-.077334v1.933338c-.277753.033143-.555505.055238-.811038.088381-.266642.033143-.533285.04419-.811037.04419-.666606 0-1.199891-.066285-1.599855-.18781-.399963-.121523-.722156-.309333-.944358-.552381-.233313-.243049-.377744-.541335-.466625-.905907-.07777-.364573-.133321-.784383-.144431-1.248384v-6.683825h-1.899827v-1.889147h-.02222z" fill="#191919"/>
      <path class="tp-logo__star" fill="#00B67A" d="M30.141707 11.07005H18.63164L15.076408.177071l-3.566342 10.892977L0 11.059002l9.321376 6.739063-3.566343 10.88193 9.321375-6.728016 9.310266 6.728016-3.555233-10.88193 9.310266-6.728016z"/>
      <path class="tp-logo__star-notch" fill="#005128" d="M21.631369 20.26169l-.799928-2.463625-5.755033 4.153914z"/>
    </svg>
  `;
  }, Rt = { width: 126, height: 31 }, C = () => u(Rt, Tt);
  var _t = (e) => [].concat(...e), St = (e) => Object.keys(e).map((t) => {
    let i = k(e[t]);
    return `${t}="${i}"`;
  }).join(" "), K = (e, t, ...i) => `<${e} ${St(t)}>${_t(i).join(`
`)}</${e}>`;
  var b = (e, ...t) => K("a", e, ...t), d = (e, ...t) => K("div", e, ...t);
  var m = (e, ...t) => K("span", e, ...t);
  var g = (e, t = "", i = {}) => {
    let { ariaHideSvg: r, ...s } = i;
    return d({ class: t, ...r ? { "aria-hidden": "true" } : {} }, e(s));
  };
  var E = "en-US";
  var Ut = { da: "DK", en: "US", ja: "JP", nb: "NO", sv: "SE" }, Ft = (e) => Ut[e] || e, A = (e) => {
    if (!e) return E;
    let t = e.split("-"), i = t[0], r = t[1];
    return r || (r = Ft(i)), i && r ? `${i}-${r.toUpperCase()}` : E;
  }, Wt = (e, t) => e.reduce((i, r) => i && i[r] ? i[r] : "", t || {}), zt = (e, t) => {
    let i = e.split(".");
    return Wt(i, t);
  }, f = (e, t, i = {}, r = []) => {
    let s = zt(e, t), o = Object.keys(i).reduce((l, n) => l.replace(n, i[n]), s);
    return r.reduce((l, n) => l.replace("[LINK-END]", "</a>").replace("[LINK-BEGIN]", n), o);
  };
  var w = "#dcdce6", Gt = (e, { rating: t, trustScore: i, color: r, translations: s, locale: o = E }) => {
    let a = `starRating-${Math.random().toString(36).substring(2)}`, n = f("starRating", s, { "[ratingStars]": i, "[totalStars]": 5 }), c = A(o);
    return `
    <svg role="img" viewBox="0 0 ${e.width} ${e.height}" xmlns="http://www.w3.org/2000/svg" ${h}>
      <title id="${a}" lang=${c}>${n}</title>
      <g class="tp-star">
          <path class="tp-star__canvas" fill="${t >= 1 && r ? r : w}" d="M0 46.330002h46.375586V0H0z"/>
          <path class="tp-star__shape" d="M39.533936 19.711433L13.230239 38.80065l3.838216-11.797827L7.02115 19.711433h12.418975l3.837417-11.798624 3.837418 11.798624h12.418975zM23.2785 31.510075l7.183595-1.509576 2.862114 8.800152L23.2785 31.510075z" fill="#FFF"/>
      </g>
      <g class="tp-star">
          <path class="tp-star__canvas" fill="${t >= 2 && r ? r : w}" d="M51.24816 46.330002h46.375587V0H51.248161z"/>
          <path class="tp-star__canvas--half" fill="${t >= 1.5 && r ? r : w}" d="M51.24816 46.330002h23.187793V0H51.248161z"/>
          <path class="tp-star__shape" d="M74.990978 31.32991L81.150908 30 84 39l-9.660206-7.202786L64.30279 39l3.895636-11.840666L58 19.841466h12.605577L74.499595 8l3.895637 11.841466H91L74.990978 31.329909z" fill="#FFF"/>
      </g>
      <g class="tp-star">
          <path class="tp-star__canvas" fill="${t >= 3 && r ? r : w}" d="M102.532209 46.330002h46.375586V0h-46.375586z"/>
          <path class="tp-star__canvas--half" fill="${t >= 2.5 && r ? r : w}" d="M102.532209 46.330002h23.187793V0h-23.187793z"/>
          <path class="tp-star__shape" d="M142.066994 19.711433L115.763298 38.80065l3.838215-11.797827-10.047304-7.291391h12.418975l3.837418-11.798624 3.837417 11.798624h12.418975zM125.81156 31.510075l7.183595-1.509576 2.862113 8.800152-10.045708-7.290576z" fill="#FFF"/>
      </g>
      <g class="tp-star">
          <path class="tp-star__canvas" fill="${t >= 4 && r ? r : w}" d="M153.815458 46.330002h46.375586V0h-46.375586z"/>
          <path class="tp-star__canvas--half" fill="${t >= 3.5 && r ? r : w}" d="M153.815458 46.330002h23.187793V0h-23.187793z"/>
          <path class="tp-star__shape" d="M193.348355 19.711433L167.045457 38.80065l3.837417-11.797827-10.047303-7.291391h12.418974l3.837418-11.798624 3.837418 11.798624h12.418974zM177.09292 31.510075l7.183595-1.509576 2.862114 8.800152-10.045709-7.290576z" fill="#FFF"/>
      </g>
      <g class="tp-star">
          <path class="tp-star__canvas" fill="${t === 5 && r ? r : w}" d="M205.064416 46.330002h46.375587V0h-46.375587z"/>
          <path class="tp-star__canvas--half" fill="${t >= 4.5 && r ? r : w}" d="M205.064416 46.330002h23.187793V0h-23.187793z"/>
          <path class="tp-star__shape" d="M244.597022 19.711433l-26.3029 19.089218 3.837419-11.797827-10.047304-7.291391h12.418974l3.837418-11.798624 3.837418 11.798624h12.418975zm-16.255436 11.798642l7.183595-1.509576 2.862114 8.800152-10.045709-7.290576z" fill="#FFF"/>
      </g>
    </svg>
  `;
  }, jt = { width: 251, height: 46 }, Re = (e) => u(jt, Gt, e);
  var y = ({ num: e, trustScore: t = null, wrapperClass: i = "", color: r, locale: s, translations: o }) => {
    let a = Math.floor(e), l = e === a ? "" : ` tp-stars--${a}--half`, n = I(r);
    return d({ class: i }, g(Re, `${n ? "tp-stars-custom-color" : `tp-stars tp-stars--${a}${l}`}`, { rating: e, trustScore: t || e, color: n, locale: s, translations: o }));
  };
  var Jt = (e) => (e > 0) - (e < 0) || +e;
  Math.sign = Math.sign || Jt;
  var T = () => g(C);
  var ei = ({ borderType: e, background: t }) => d({ class: `tp-widget-verified-review-collector tp-widget-review--placeholder ${e} ${t}` }, [y({ num: 0, color: "", locale: "", translations: { starRating: "" } }), d({ class: "tp-widget-review__placeholder tp-widget-review__placeholder--small" }), ...be(2).map(() => d({ class: "tp-widget-review__placeholder tp-widget-review__placeholder" }))]), Ce = ({ borderType: e, background: t }) => d({ class: "tp-widget-reviews tp-widget-reviews--placeholder" }, ei({ borderType: e, background: t }));
  var ti = "#ff3722", ii = "#ff8622", ri = "#ffce00", si = "#73cf11", oi = "#00b67a", N = "#949494", Y = "#707070", D = "#1c1c1c", P = "#ffffff", M = (e) => {
    switch (e) {
      case 1:
        return ti;
      case 2:
        return ii;
      case 3:
        return ri;
      case 4:
        return si;
      case 5:
        return oi;
      default:
        return N;
    }
  }, Ae = (e, t, i) => t < i ? M(i) : e === "dark" ? Y : N, O = (e, t, i) => t < i ? e === "dark" ? D : P : e === "glass" || e === "dark" ? D : P;
  var Q = "tp-verified-review-star-bg", J = "tp-verified-review-star-group", S = "tp-verified-review-star-path", ee = "tp-verified-widget-stars-radiogroup", $ = "tp-verified-widget-star-focused", De = "tp-verified-review-collector-link", Pe = "data-stars", V = 5, ni = "M48,64.7 L62.6,61 L68.7,79.8 L48,64.7 Z M81.6,40.4 L55.9,40.4 L48,16.2 L40.1,40.4 L14.4,40.4 L35.2,55.4 L27.3,79.6 L48.1,64.6 L60.9,55.4 L81.6,40.4 Z", ai = [{ star: 0, lower: 0, upper: 0.99 }, { star: 1, lower: 1, upper: 1.24 }, { star: 1.5, lower: 1.25, upper: 1.74 }, { star: 2, lower: 1.75, upper: 2.24 }, { star: 2.5, lower: 2.25, upper: 2.74 }, { star: 3, lower: 2.75, upper: 3.24 }, { star: 3.5, lower: 3.25, upper: 3.74 }, { star: 4, lower: 3.75, upper: 4.24 }, { star: 4.5, lower: 4.25, upper: 4.74 }, { star: 5, lower: 4.75, upper: 5 }], li = (e) => ai.find(({ lower: t, upper: i }) => e >= t && e <= i), Ne = (e) => {
    switch (e) {
      case "dark":
        return Y;
      default:
        return N;
    }
  }, ci = (e, t, i) => e ? t === "dark" ? D : P : i?.getAttribute("data-fill") || "", Me = (e, t, i, r) => {
    let s = e.querySelector(`.${Q}${t}`), o = e.querySelector(`.${S}${t}`);
    s && s.setAttribute("fill", i), o && o.setAttribute("fill", r);
  }, B = (e, t, i) => {
    let r = M(e), s = Ne(t);
    i.getElementById(De)?.setAttribute(Pe, `${e}`);
    for (let a = 0; a < V; a++) {
      let l = a < e, n = l ? r : s, c = i.querySelector(`.${S}${a}`), p = ci(l, t, c);
      Me(i, a, n, p);
    }
  }, di = (e, t, i) => {
    let r = M(e), s = Ne(t);
    i.getElementById(De)?.removeAttribute(Pe);
    for (let a = 0; a < V; a++) {
      let n = a < e ? r : s, p = i.querySelector(`.${S}${a}`)?.getAttribute("data-fill") || "";
      Me(i, a, n, p);
    }
  }, Oe = ({ container: e, background: t, currentRating: i }) => {
    for (let s = 0; s < V; s++) {
      let o = e.querySelector(`.${J}${s}`);
      o && (o.style.cursor = "pointer", o.addEventListener("mouseenter", () => {
        e.querySelectorAll(`.${$}`).forEach((l) => l.classList.remove($)), B(s + 1, t, e);
      }));
    }
    let r = e.getElementById(ee);
    r && r.addEventListener("mouseleave", () => {
      di(i, t, e);
    });
  }, pi = (e, t, i = "Rating", r = "{n} stars out of 5") => {
    let s = `<div id="${ee}" role="radiogroup" aria-label="${i}">
`;
    for (let o = 0; o < V; o++) {
      let a = o + 1 === t, l = o + 1, n = r.replace("{n}", String(l));
      s += `
      <span
        class="tp-verified-widget-star-radio ${J} ${J}${o}"
        role="radio"
        aria-checked="${a}"
        tabindex="${a ? "0" : "-1"}"
        data-star="${l}"
        aria-label="${n}"
      >
        <svg class="tp-verified-widget-star-svg" width="96" height="96" viewBox="0 0 96 96">
          <rect
            class="${Q} ${Q}${o}"
            data-fill="${O(e, o, t)}"
            width="96"
            height="96"
            fill="${Ae(e, o, t)}"
          />
          <path
            class="${S} ${S}${o}"
            data-fill="${O(e, o, t)}"
            d="${ni}"
            fill="${O(e, o, t)}"
          />
        </svg>
      </span>
    `;
    }
    return s += "</div>", s;
  }, $e = ({ container: e, currentRating: t, onNavigate: i, onSelect: r }) => {
    let s = e.getElementById(ee);
    if (!s) return;
    let o = Array.from(s.querySelectorAll(".tp-verified-widget-star-radio")), a = t > 0 ? t - 1 : 0;
    function l(n) {
      o.forEach((c, p) => {
        c.setAttribute("tabindex", p === n ? "0" : "-1"), c.setAttribute("aria-checked", p === n ? "true" : "false");
      }), o[n].focus(), a = n;
    }
    o.forEach((n, c) => {
      n.setAttribute("tabindex", c === a ? "0" : "-1"), n.setAttribute("aria-checked", c === a ? "true" : "false"), n.addEventListener("focus", () => {
        n.classList.add($), i?.(c + 1);
      }), n.addEventListener("blur", () => {
        n.classList.remove($);
      }), n.addEventListener("click", (p) => {
        p.stopPropagation(), p.preventDefault(), l(c), r?.(c + 1);
      });
    }), s.addEventListener("keydown", (n) => {
      if (n.key === "ArrowRight" || n.key === "ArrowUp") {
        n.preventDefault();
        let c = (a + 1) % o.length;
        l(c), i?.(c + 1);
      } else if (n.key === "ArrowLeft" || n.key === "ArrowDown") {
        n.preventDefault();
        let c = (a - 1 + o.length) % o.length;
        l(c), i?.(c + 1);
      } else (n.key === " " || n.key === "Enter") && (n.preventDefault(), l(a), r?.(a + 1));
    });
  }, Ve = ({ hasAnimatedStars: e, background: t, ratingGroupLabel: i, starLabel: r }) => {
    let s = li(0);
    return d({ class: `tp-widget-interactive-stars ${e ? "tp-verified-review-star--animated" : ""}` }, [pi(t, s?.star || 0, i, r)]);
  };
  var Be = ({ baseData: e, hasAnimatedStars: t, borderType: i, background: r }) => {
    let { links: { evaluateEmbedUrl: s }, translations: o } = e, { reviewUsOnLabel: a, ratingGroupLabel: l, starLabel: n } = o, c = d({ class: "tp-logo-outer" }, [d({ class: "tp-widget-logo", "aria-hidden": true }, `${T()}`)]);
    return b({ id: "tp-verified-review-collector-link", class: "tp-link tp-widget--hidden", href: s, rel: "nofollow", target: "_blank" }, [d({ class: `tp-widget-verified-review-collector ${i} ${r}` }, d({ class: "tp-widget-verified-review-collector-content" }, [d({ class: "tp-summary-signals" }, [m({ class: "tp-widget-reviewus" }, a), d({ class: "tp-logo" }, c)]), d({ class: "tp-widget-stars" }, Ve({ background: r, hasAnimatedStars: t, ratingGroupLabel: l, starLabel: n }))]))]);
  };
  var He = ({ target: e }) => {
    let r = Math.round((window.screen.width - 640) / 2), s = Math.round((window.screen.height - 800) / 2), o = `width=640,height=800,left=${r},top=${s},scrollbars=yes,resizable=yes`;
    try {
      let a = window.open("", e, o);
      if (!a) return null;
      try {
        if (a.closed || typeof a.closed > "u") return null;
      } catch (l) {
        return console.warn("Popup blocked or cross-origin access prevented:", l instanceof Error ? l.message : String(l)), null;
      }
      return a;
    } catch (a) {
      return console.log("Popup blocked", a), null;
    }
  };
  var ui = ["data", "iv", "sig", "tag", "experienceDate", "stars", "businessUnitId"], L = (e, t) => {
    let i = document.createElement("input");
    return i.type = "hidden", i.name = e, i.value = t, i;
  }, Ue = ({ shadow: e, payload: t, experienceDate: i, stars: r, businessUnitId: s, domain: o, locale: a, tags: l }) => {
    let n = document.createElement("form"), c = "verifiedReviewCollector", p = He({ target: c });
    n.method = "POST", n.action = "https://api.trustpilot.com/v1/review-collection/initiate", n.target = p ? c : "_blank";
    for (let [ce, mt] of Object.entries(t)) if (ui.includes(ce)) {
      let ht = L(ce, mt);
      n.appendChild(ht);
    }
    n.appendChild(L("businessUnitId", s)), n.appendChild(L("domain", o)), n.appendChild(L("ed", i)), n.appendChild(L("type", "verified-widget")), r && n.appendChild(L("s", r)), l && n.appendChild(L("tags", l)), n.appendChild(L("locale", a)), e.appendChild(n), n.submit(), e.removeChild(n);
  };
  var Fe = ({ params: e, widgetContent: t }) => {
    let { styleSize: i, locale: r } = e;
    return d({ id: "tp-widget-wrapper", class: `tp-widget-wrapper tp-widget-wrapper--${i?.toLowerCase()} ${r?.slice(0, 2)}` }, [t]);
  };
  var We = ({ profileUrl: e, reviewUsOnLabel: t }) => b({ class: "tp-widget-verified-review-collector-fallback", href: e, target: "_blank" }, [m({ class: "tp-widget-reviewus tp-widget-reviewus--fallback" }, t), m({ class: "tp-widget-logo" }, [T()])]), ze = () => b({ class: "tp-widget-verified-review-collector-fallback", href: "https://www.trustpilot.com", target: "_blank" }, [m({ class: "tp-widget-logo" }, [T()])]);
  function Ge(e, t) {
    let i = document.createElement("style");
    if (i.textContent = he, e.appendChild(i), t) {
      let r = e.host;
      r.style.display = "block", r.style.width = t;
    }
  }
  function je(e, t, i, r) {
    let s = document.createElement("div");
    return s.id = "tp-verified-review-collector-placeholder", s.classList.add("tp-widget-wrapper", `tp-widget-wrapper--${t.toLowerCase()}`), s.innerHTML = Ce({ borderType: i, background: r }), e.appendChild(s), s;
  }
  function mi(e) {
    e.getElementById("tp-verified-review-collector-placeholder")?.remove();
  }
  function Ke(e, t) {
    mi(e), e.appendChild(t);
  }
  function hi(e, t) {
    let { locale: i, borderType: r, background: s, hasAnimatedStars: o } = t;
    ye(i);
    let a = Be({ locale: i, baseData: e, size: "M", hasAnimatedStars: o, borderType: r, background: s }), l = Fe({ params: t, widgetContent: a }), n = document.createElement("div");
    return z(n, l, false), { container: n };
  }
  function qe(e, t) {
    let { container: i } = hi(e, t);
    return i;
  }
  function Xe(e, t) {
    Oe({ container: e, background: t, currentRating: 0 }), $e({ container: e, background: t, currentRating: 0, onNavigate: (i) => {
      B(i, t, e);
    }, onSelect: (i) => {
      let r = e.getElementById("tp-verified-review-collector-link");
      r && (r.setAttribute("data-stars", `${i}`), r.click()), B(i, t, e);
    } });
  }
  function Ze() {
    let e = false, t;
    return { isReady: () => e, setOnReady: (i) => {
      if (t = i, e) return i();
    }, markAsReady: () => {
      e = true, t?.();
    }, reset: () => {
      e = false, t = null;
    } };
  }
  function Ye() {
    let e = navigator.userAgent.toLowerCase();
    return e.indexOf("msie") !== -1 ? parseInt(e.split("msie")[1]) : false;
  }
  function H(e) {
    try {
      return JSON.parse(e.responseText);
    } catch {
      return e.responseText;
    }
  }
  function gi(e) {
    let t = [];
    for (let i in e) e.hasOwnProperty(i) && t.push(`${encodeURIComponent(i)}=${encodeURIComponent(e[i])}`);
    return t.join("&");
  }
  function Qe() {
  }
  function fi(e) {
    let t = window.XMLHttpRequest || ActiveXObject, i = new t("MSXML2.XMLHTTP.3.0");
    i.open(e.type, e.url, true), i.setRequestHeader("Content-type", "application/x-www-form-urlencoded"), i.onreadystatechange = function() {
      i.readyState === 4 && (i.status >= 200 && i.status < 300 ? e.success(H(i)) : e.error(H(i)));
    }, i.send(e.data);
  }
  function wi(e) {
    let t = new window.XDomainRequest(), i = window.location.protocol;
    e.url = e.url.replace(/https?:/, i), t.open(e.type, e.url), t.onload = function() {
      e.success(H(t));
    }, t.onerror = function() {
      e.error(H(t));
    }, setTimeout(function() {
      t.send(e.data);
    }, 0);
  }
  function Je(e) {
    let t = { type: e.type || "GET", error: e.error || Qe, success: e.success || Qe, data: e.data, url: e.url || "" };
    t.type === "GET" && t.data && (t.url = `${t.url}?${gi(t.data)}`, delete t.data), Ye() && Ye() <= 9 ? wi(t) : fi(t);
  }
  function vi(e, t) {
    let { anonymousId: i, sessionExpiry: r, ...s } = t, { businessUnitId: o, templateId: a, ...l } = s, n = { ...l, ...s.group && i ? { userId: i } : { nosettings: "1" }, businessUnitId: o, widgetId: a }, c = Object.keys(n).map((p) => `${p}=${encodeURIComponent(n[p] ?? "")}`).join("&");
    return `https://widget.trustpilot.com/stats/${e}?${c}`;
  }
  function te(e, t, i) {
    let r = vi(e, t);
    try {
      if (!t.businessUnitId || !t.templateId) {
        i?.warn("tracking", `Skipping ${e}: missing businessUnitId or templateId`);
        return;
      }
      i?.info("tracking", `Sending ${e}`, { businessUnitId: t.businessUnitId }), Je({ url: r });
    } catch (s) {
      i?.warn("tracking", `${e} request failed`, { error: s instanceof Error ? s.message : String(s) });
    }
  }
  var et = function(e, t) {
    te("TrustboxEngagement", e, t);
  }, tt = function(e, t) {
    te("TrustboxImpression", e, t);
  }, it = function(e, t) {
    te("TrustboxView", e, t);
  };
  var ie = (e, t) => {
    t && t.classList.remove("tp-widget--hidden"), e.getElementById("tp-widget-loader")?.remove();
  }, re = ({ baseData: e, container: t }) => {
    let { links: { profileUrl: i }, translations: r } = e, { reviewUsOnLabel: s } = r;
    t.getElementById("tp-verified-review-collector-placeholder")?.remove();
    let o = document.createElement("div");
    o.classList.add("tp-widget-fallback-container");
    let a = We({ reviewUsOnLabel: s, profileUrl: i });
    o.innerHTML = a, t.appendChild(o);
  }, se = (e) => {
    e.getElementById("tp-verified-review-collector-placeholder")?.remove();
    let t = document.createElement("div");
    t.classList.add("tp-widget-fallback-container");
    let i = ze();
    t.innerHTML = i, e.appendChild(t);
  }, rt = (e) => {
    let t = { referringNameMatch: e.referringNames?.includes(e.hostName) ?? false, bypass: e.bypass ?? false, domainNameMatch: e.hostName.includes(e.domainName), sandboxId: de.includes(e.businessUnitId) }, i = null;
    return t.referringNameMatch ? i = "referringName" : t.bypass ? i = "bypass" : t.domainNameMatch ? i = "domainMatch" : t.sandboxId && (i = "sandbox"), { isValid: i !== null, matchedRule: i, checks: t };
  };
  var x = class extends Error {
    constructor(i, r, s) {
      super(`[Trustpilot In-app review collector] ${i}: ${r}`);
      this.code = i;
      this.details = s;
      this.name = "WidgetError";
    }
  };
  async function st(e, t, i, r) {
    let s = "https://api.trustpilot.com/v1/review-collection/validate";
    r?.info("api", "Validating payload", { businessUnitId: t, locale: i });
    try {
      let o = await fetch(s, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...e, businessUnitId: t, locale: i }) });
      if (!o.ok) {
        let l = null;
        try {
          l = await o.json();
        } catch {
        }
        let n = l;
        if (n !== null && typeof n.isValid == "boolean" && n.businessUnit && n.translations && n.links) {
          let c = n.businessUnit;
          return r?.warn("api", "Validation endpoint returned non-OK with structured fallback data", { status: o.status, isValid: n.isValid }), { isValid: n.isValid, translations: n.translations, businessUnit: { identifyingName: c.identifyingName, referringNames: c.referringNames ?? [] }, links: n.links };
        }
        throw r?.error("api", "Validation endpoint returned error", { status: o.status, statusText: o.statusText }), new x("API_RESPONSE_INVALID", "Validation endpoint returned a non-OK response", { status: o.status, statusText: o.statusText });
      }
      let a = await o.json();
      return r?.info("api", "Validation response received", { isValid: a.isValid }), a;
    } catch (o) {
      throw o instanceof x ? o : new x("API_REQUEST_FAILED", "Validation request failed", { message: o instanceof Error ? o.message : String(o) });
    }
  }
  function ot(e) {
    let t = bi(e);
    return e.shadow.host.addEventListener("customerDataResponse", t), () => {
      e.shadow.host.removeEventListener("customerDataResponse", t);
    };
  }
  function bi(e) {
    return async (t) => {
      if (t.type !== "customerDataResponse") return;
      let i = t.detail, r = F.includes(window.location.hostname);
      try {
        e.logger?.info("customer-data", "customerDataResponse event received, validating payload");
        let s = await st(i, e.params.businessUnitId, e.params.locale, e.logger), o = { translations: s.translations, businessUnit: s.businessUnit, links: s.links }, { identifyingName: a, referringNames: l } = s?.businessUnit || {};
        if (!a || !s) return e.logger?.warn("customer-data", "Payload invalid: missing domain or validation result", { hasDomain: !!a, hasValidationResult: !!s }), e.onInvalidPayloadReceived?.(o);
        let n = rt({ hostName: window.location.hostname, domainName: a, businessUnitId: e.params.businessUnitId, bypass: e.hostBypass, referringNames: l });
        return n.isValid ? (e.logger?.info("customer-data", "Host validation passed", { matchedRule: n.matchedRule }), !s.isValid && !r ? (e.logger?.warn("customer-data", "Payload marked as invalid by API", { isValid: s.isValid, isInB2BAppPreview: r }), e.onInvalidPayloadReceived?.(o)) : (e.logger?.info("customer-data", "Payload validated successfully"), e.onValidPayloadReceived?.(i, o))) : (e.logger?.warn("customer-data", "Host validation failed", { hostName: window.location.hostname, expectedDomain: a, referringNames: l, bypass: e.hostBypass, checks: n.checks }), e.onInvalidPayloadReceived?.(o));
      } catch (s) {
        return e.logger?.error("customer-data", "Payload validation failed", { error: s instanceof Error ? s.message : String(s) }), e.onError?.();
      }
    };
  }
  function nt(e, t, i) {
    return (r) => {
      if (r.preventDefault(), F.includes(window.location.hostname)) return;
      let a = r.target.getAttribute("data-stars") || null;
      yi(a, e.params), Li(t, i, a, e.params, e.shadow);
    };
  }
  function yi(e, t) {
    et({ source: "TrustboxVerifiedReviewCollectorClick", stars: e || "0", businessUnitId: t.businessUnitId, templateId: t.templateId, locale: t.locale, styleSize: t.styleSize, borderType: t.borderType, background: t.background, hasAnimatedStars: `${t.hasAnimatedStars}` });
  }
  function Li(e, t, i, r, s) {
    let o = /* @__PURE__ */ new Date(), a = `${o.getFullYear()}-${String(o.getMonth() + 1).padStart(2, "0")}-${String(o.getDate()).padStart(2, "0")}`;
    Ue({ payload: e, shadow: s, businessUnitId: r.businessUnitId, domain: t, experienceDate: a, stars: i, locale: r.locale, tags: r.tags });
  }
  var oe = class {
    hasSentImpression = false;
    hasSentViewTracking = false;
    hasBeenVisible;
    sendMessage;
    isTrustBoxVisible;
    session;
    sessionExpiry;
    group;
    anonymousId;
    testId;
    templateId;
    isInitialized = false;
    listenersAttached = false;
    scrollEventListener;
    resizeEventListener;
    constructor(t, i, { session: r, sessionExpiry: s, group: o, anonymousId: a, testId: l, templateId: n }) {
      this.hasSentImpression = false, this.hasSentViewTracking = false, this.isInitialized = false, this.listenersAttached = false, this.sendMessage = t, this.isTrustBoxVisible = i, this.session = r, this.group = o, this.sessionExpiry = s, this.anonymousId = a, this.testId = l, this.templateId = n;
    }
    initialize() {
      this.isInitialized || (this.isInitialized = true, this.sendImpressionData(), this.attachListener(), requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          this.shouldDetachListener();
        });
      }));
    }
    getTrackingData(t) {
      let i = { command: t, url: window.document.URL, referrer: window.document.referrer, userAgent: window.navigator.userAgent, language: window.navigator.userLanguage || window.navigator.language, platform: window.navigator.platform };
      return this.session && this.group && (i.session = this.session, i.sessionExpiry = this.sessionExpiry), this.anonymousId && (i.anonymousId = this.anonymousId), this.testId && (i.testId = this.testId), this.templateId && (i.templateId = this.templateId), i;
    }
    sendImpressionData() {
      if (this.hasSentImpression) return;
      this.hasSentImpression = true;
      let t = this.getTrackingData("impression-received");
      this.sendMessage(t);
    }
    sendVisibilityData() {
      if (this.hasSentViewTracking) return;
      this.hasSentViewTracking = true;
      let t = this.getTrackingData("trustbox-in-viewport");
      this.sendMessage(t);
    }
    attachListener() {
      if (this.listenersAttached) return;
      let t = null, i = () => {
        t && clearTimeout(t), t = setTimeout(() => {
          this.shouldDetachListener() && this.removeEventListeners();
        }, 100);
      }, r = { passive: true, capture: false };
      this.scrollEventListener = i, this.resizeEventListener = i, window.addEventListener("scroll", this.scrollEventListener, r), window.addEventListener("resize", this.resizeEventListener, r), this.listenersAttached = true;
    }
    removeEventListeners() {
      this.listenersAttached && (this.scrollEventListener && window.removeEventListener("scroll", this.scrollEventListener), this.resizeEventListener && window.removeEventListener("resize", this.resizeEventListener), this.listenersAttached = false, this.scrollEventListener = void 0, this.resizeEventListener = void 0);
    }
    shouldDetachListener() {
      return this.hasSentViewTracking ? true : this.isTrustBoxVisible() ? this.hasSentImpression ? (this.hasBeenVisible || (this.hasBeenVisible = true), this.sendVisibilityData(), true) : (this.hasBeenVisible = true, false) : false;
    }
    destroy() {
      this.removeEventListeners(), this.isInitialized = false;
    }
  }, at = oe;
  var ne = class {
    trackingInstance;
    options;
    context;
    isInitialized = false;
    constructor(t, i) {
      this.options = { trackingElementId: "tp-widget-tracking-element", visibilityThreshold: 0.5, ...t }, this.context = i;
    }
    initialize() {
      if (!this.isInitialized) try {
        let t = { session: this.options.session, sessionExpiry: this.options.sessionExpiry, group: this.options.group, anonymousId: this.options.anonymousId, testId: this.options.testId, templateId: this.options.templateId };
        this.trackingInstance = new at(this.sendMessage, this.isWidgetVisible, t), this.getTrackingElement() && (this.trackingInstance.initialize(), this.isInitialized = true);
      } catch (t) {
        this.context.logger?.warn("tracking", "Tracking initialization failed", { error: t instanceof Error ? t.message : String(t) });
      }
    }
    destroy() {
      this.trackingInstance && (this.trackingInstance.destroy(), delete this.trackingInstance), this.isInitialized = false;
    }
    getTrackingElement() {
      return this.context.shadowRoot.getElementById(this.options.trackingElementId) || this.context.shadowRoot.querySelector("[data-tracking]") || this.context.element;
    }
    isWidgetVisible = () => {
      let t = this.getTrackingElement();
      if (!t) return false;
      let i = t.getBoundingClientRect(), r = this.options.visibilityThreshold;
      return i.top >= 0 && i.left >= 0 && i.bottom - i.height * r <= (window.innerHeight || document.documentElement.clientHeight) && i.right - i.width * r <= (window.innerWidth || document.documentElement.clientWidth);
    };
    sendMessage = (t) => {
      try {
        t.command === "impression-received" ? this.options.onImpressionSent?.(t) : t.command === "trustbox-in-viewport" && this.options.onViewSent?.(t);
      } catch (i) {
        this.context.logger?.warn("tracking", "Tracking message send failed", { command: t.command, error: i instanceof Error ? i.message : String(i) });
      }
    };
  };
  function lt(e, t) {
    return new ne(e, t);
  }
  function ct(e, t) {
    return { shadowRoot: e, element: t };
  }
  function pt(e) {
    let t = xi(e.params), i = ct(e.shadow, e.element), r = lt(t, i);
    return r.initialize(), r;
  }
  function xi(e) {
    return { templateId: e.templateId, trackingElementId: "tp-verified-review-collector-link", visibilityThreshold: 0.5, onImpressionSent: (t) => {
      tt(dt(t, e));
    }, onViewSent: (t) => {
      it(dt(t, e));
    } };
  }
  function dt(e, t) {
    let { command: i, sessionExpiry: r, ...s } = e;
    return { ...s, ...r && { sessionExpiry: r.toString() }, businessUnitId: t.businessUnitId, templateId: t.templateId, locale: t.locale, styleSize: t.styleSize, borderType: t.borderType, background: t.background, hasAnimatedStars: t.hasAnimatedStars?.toString() ?? "undefined", tags: t.tags || "undefined" };
  }
  var ae = "[Trustpilot In-app review collector]", Ei = { info() {
  }, warn() {
  }, error() {
  } };
  function Ii() {
    return { info(e, t, ...i) {
      console.log(`${ae} [${e}]`, t, ...i);
    }, warn(e, t, ...i) {
      console.warn(`${ae} [${e}]`, t, ...i);
    }, error(e, t, ...i) {
      console.error(`${ae} [${e}]`, t, ...i);
    } };
  }
  function le(e) {
    if (e.getAttribute("debug") === "true") return true;
    try {
      if (typeof window < "u" && (new URLSearchParams(window.location.search).get("tp-debug") === "true" || window.__TP_DEBUG__ === true)) return true;
    } catch {
    }
    return false;
  }
  function ut(e) {
    return e ? Ii() : Ei;
  }
  var U = class extends HTMLElement {
    shadow;
    lifecycle;
    widgetTracker;
    timer;
    logger;
    cleanupCustomerDataListener;
    constructor() {
      super(), this.shadow = this.attachShadow({ mode: "closed" }), this.lifecycle = Ze();
    }
    set onReady(t) {
      this.lifecycle.setOnReady(t);
    }
    connectedCallback() {
      this.logger = ut(le(this)), this.logger.info("init", "Initializing", { businessUnitId: this.getAttribute("businessunit-id"), templateId: this.getAttribute("template-id"), locale: this.getAttribute("locale") }), this.initializeWidget().catch((t) => {
        this.logger.error("init", "Initialization failed", { error: t instanceof x ? t.code : t instanceof Error ? t.message : String(t), businessUnitId: this.getAttribute("businessunit-id") }), se(this.shadow), this.emitDebugEvent("initialization-failed", { error: t instanceof Error ? t.message : String(t) });
      });
    }
    disconnectedCallback() {
      this.cleanup();
    }
    async initializeWidget() {
      let t = me(this);
      Ge(this.shadow, t.styleWidth), je(this.shadow, t.styleSize, t.borderType, t.background), this.cleanupCustomerDataListener = ot({ shadow: this.shadow, hostBypass: t.hostBypass, params: t, logger: this.logger, onValidPayloadReceived: (i, r) => {
        this.logger.info("lifecycle", "Valid payload received, rendering"), this.emitDebugEvent("payload-valid", { domain: r?.businessUnit?.identifyingName });
        let s = qe(r, t);
        Ke(this.shadow, s), Xe(this.shadow, t.background), this.widgetTracker = pt({ shadow: this.shadow, element: this, params: t });
        let { identifyingName: o } = r?.businessUnit || {}, a = nt({ shadow: this.shadow, baseData: r, params: t }, i, `${o}`), l = this.shadow.getElementById("tp-verified-review-collector-link");
        l && l.addEventListener("click", a), ie(this.shadow, l);
      }, onInvalidPayloadReceived: (i) => {
        this.logger.warn("lifecycle", "Invalid payload received, showing fallback"), this.emitDebugEvent("payload-invalid", { domain: i?.businessUnit?.identifyingName }), re({ baseData: i, container: this.shadow });
      }, onError: () => {
        this.logger.error("lifecycle", "Error during payload processing, showing error fallback"), this.emitDebugEvent("error", { phase: "payload-processing" }), se(this.shadow);
      } }), this.lifecycle.markAsReady(), this.logger.info("lifecycle", "Ready, waiting for customerDataResponse event");
    }
    emitDebugEvent(t, i) {
      le(this) && this.dispatchEvent(new CustomEvent("tp-debug", { detail: { type: t, data: i, timestamp: Date.now() }, bubbles: true }));
    }
    cleanup() {
      this.timer && clearInterval(this.timer), this.cleanupCustomerDataListener?.(), this.widgetTracker?.destroy(), this.lifecycle.reset();
    }
  };
  customElements.define("trustbox-verified-review-collector", U);
})();
