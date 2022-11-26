function initMenu(selector, language, getPageForLn) {
  async function loadMenu(e) {
    const menuPage = await fetch(language ? `/${language}/menu` : '/menu');
    if (menuPage.status !== 200) {
      console.warn(`Could not retrieve menu (code: ${menuPage.status})`);
      return;
    }
    const menuHTML = await menuPage.text();
    const menuElt = document.createElement("div");
    menuElt.innerHTML = menuHTML;
    const toRemove = [];
    menuElt.childNodes.forEach((n) => {
      if (n.nodeName === "STYLE" || n.NodeName === "NOSCRIPT") {
        toRemove.push(n);
      } else if (n.nodeName === "SCRIPT"
        || ( n.nodeName === "META"
          && n.attributes[0].value === "next-head-count"
        )
      ) {
        const script = document.createElement("script");
  
        Array.from(n.attributes).forEach((attr) => {
          script.setAttribute(attr.name, attr.value) 
        });
  
        const scriptText = document.createTextNode(n.innerHTML);
        script.appendChild(scriptText);
        document.head.appendChild(script);
        toRemove.push(n);
      } else if (n.nodeName === "SCRIPT") {
        console.debug(`No change for ${n.nodeName}`);
      }
    });
    toRemove.forEach((n) => menuElt.removeChild(n));
    document.querySelector(selector).appendChild(menuElt);
  }
  if (getPageForLn) {
    // Set hook to be used by menu.
    window.pnft_getPageForLn = getPageForLn;
  }
  window.addEventListener("load", loadMenu);
}
