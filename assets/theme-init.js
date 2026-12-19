'use strict';
(()=>{try{const p=localStorage.getItem('ayitipost.theme.v1')||'light';const dark=p==='dark'||(p==='system'&&matchMedia('(prefers-color-scheme: dark)').matches);document.documentElement.dataset.theme=dark?'dark':'light';document.documentElement.style.colorScheme=dark?'dark':'light'}catch{}})();
