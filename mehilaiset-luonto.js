(function(){
 function translateAlt(){var lang=document.documentElement.lang==='en'?'en':'fi';document.querySelectorAll('[data-alt-fi]').forEach(function(img){img.alt=img.getAttribute('data-alt-'+lang);});}
 new MutationObserver(translateAlt).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});translateAlt();
})();
