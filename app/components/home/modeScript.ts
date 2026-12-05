/**
 * Runs inline at the top of the homepage, before any of it is parsed or
 * painted, and marks <html> with how the page should behave:
 *
 *   data-motion="on" | "off"   "off" for Reduce Motion, very short or very
 *                              narrow windows: every section in plain flow,
 *                              phones as still images, nothing pinned.
 *   data-layout="narrow"       phones and portrait tablets: the stacked layout.
 *   data-intro="pre"           hero parts wait off-stage until the engine
 *                              (motion.ts) brings them in.
 *   data-intro-skip            no loader: it already played this session, or
 *                              the visitor came for a section (/#wallet), who
 *                              lands there directly via data-jump.
 *
 * The layout is measured for one mode; crossing into another (rotating a
 * tablet, dragging a window narrow) reloads the page under a black cover.
 */
export const MODE_SCRIPT = `(function(){try{
var R=document.documentElement,L=location;
function mode(){var w=innerWidth,h=innerHeight;
var off=matchMedia("(prefers-reduced-motion: reduce)").matches||h<500||w<330;
var narrow=w<1000&&(w<=h*1.1||w<700);
return(off?"off":"on")+(narrow?" narrow":"");}
var m=mode(),p=m.split(" ");
R.dataset.motion=p[0];if(p[1])R.dataset.layout="narrow";
if(p[0]==="on"){
R.dataset.intro="pre";
var seen=false;try{seen=sessionStorage.getItem("vibe.intro")==="1"}catch(e){}
if(L.hash.length>1){R.dataset.jump=decodeURIComponent(L.hash.slice(1));history.replaceState(null,"",L.pathname+L.search);}
if(seen||R.dataset.jump)R.dataset.introSkip="";
if("scrollRestoration" in history)history.scrollRestoration="manual";
}
var t=0;addEventListener("resize",function(){clearTimeout(t);
if(mode()===m){delete R.dataset.switching;return;}
R.dataset.switching="";
t=setTimeout(function(){if(mode()!==m)L.reload();else delete R.dataset.switching;},350);});
}catch(e){}})();`;
