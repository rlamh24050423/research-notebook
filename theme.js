(function(){
  const light=document.getElementById('themeLight'),dark=document.getElementById('themeDark');
  function setTheme(mode,persist){
    document.documentElement.dataset.theme=mode;
    light.setAttribute('aria-pressed',String(mode==='light'));
    dark.setAttribute('aria-pressed',String(mode==='dark'));
    if(persist){try{localStorage.setItem('research-notebook-universal-theme',mode);}catch(e){}}
  }
  light.addEventListener('click',()=>setTheme('light',true));
  dark.addEventListener('click',()=>setTheme('dark',true));
  setTheme(document.documentElement.dataset.theme==='dark'?'dark':'light',false);
})();
