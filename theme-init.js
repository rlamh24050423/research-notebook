(function(){
  let mode='light';
  try{const saved=localStorage.getItem('research-notebook-universal-theme');if(saved==='light'||saved==='dark')mode=saved;}catch(e){}
  document.documentElement.dataset.theme=mode;
})();
