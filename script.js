$(document).ready(function(){

$("#readyLog").text("jQuery is ready!")

$("#applyMeta").click(function(){
 const n=$("#metaName").val().trim()||"Nazifullah"
 const g=$("#metaGroup").val().trim()||"Your Group"
 $("#studentName").text(n)
 $("#studentGroup").text(g)
 $("#readyLog").text(`Meta applied: ${n} | ${g}`)
})
$("#resetMeta").click(function(){
 $("#metaName,#metaGroup").val("")
 $("#studentName").text("Nazifullah")
 $("#studentGroup").text("Your Group")
 $("#readyLog").text("Meta reset")
})
$("#theme").click(function(){
 const s=$("body").css("animation-duration")==="22s"?"12s":"22s"
 $("body").css("animation-duration",s)
})

const $id=$("#byId"),$cls=$(".byClass"),$tag=$("#task-1 .sel p").last()
$("#changeText").click(function(){
 $id.text("Updated by #id")
 $cls.html("<em>Updated by .class</em>")
 $tag.text("Updated by tag")
})
$("#changeStyle").click(function(){
 $id.css({background:"#e8edff",border:"1px solid #cbd6ff"})
 $cls.css({background:"#eaf0ff",border:"1px solid #cbd6ff"})
 $tag.css({background:"#eef3ff",border:"1px solid #cbd6ff"})
})
$("#resetSelectors").click(function(){
 $id.text("Select by ID").attr("style","")
 $cls.text("Select by class").attr("style","")
 $tag.text("Select by tag").attr("style","")
})

$("#hideBtn").click(()=>$("#visText").hide(200))
$("#showBtn").click(()=>$("#visText").show(200))
$("#toggleBtn").click(()=>$("#visText").toggle(200))

const svg=(c1,c2,w,h)=>"data:image/svg+xml;utf8,"+encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' width='"+w+"' height='"+h+"'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0%' stop-color='"+c1+"'/><stop offset='100%' stop-color='"+c2+"'/></linearGradient></defs><rect width='100%' height='100%' fill='url(#g)'/></svg>")
const imgSet=[svg("#2f5cff","#9bb9ff",540,280),svg("#26d07c","#a7f0c9",540,280),svg("#e5486e","#ffc2d0",540,280),svg("#ffb020","#ffe5b5",540,280)]
$("#fadeImg").attr("src",imgSet[0])
$("#fadeInBtn").click(()=>$("#fadeImg").fadeIn(220))
$("#fadeOutBtn").click(()=>$("#fadeImg").fadeOut(220))
$("#fadeToggleBtn").click(()=>$("#fadeImg").fadeToggle(220))

$("#slideToggleBtn,#slideToggleBtn2").click(()=>$("#slidePanel").slideToggle(220))
$("#slideUpBtn").click(()=>$("#slidePanel").slideUp(220))
$("#slideDownBtn").click(()=>$("#slidePanel").slideDown(220))

const $list=$("#dynamicList")
function bindList(){
 $list.off("click","li").on("click","li",function(){
  $(this).animate({opacity:.5},100).animate({opacity:1},100)
 })
}
bindList()
$("#prependItem").click(function(){
 const t=$("#newItemText").val().trim()||"Item "+Date.now().toString().slice(-3)
 $list.prepend($("<li/>").text(t));bindList()
})
$("#appendItem").click(function(){
 const t=$("#newItemText").val().trim()||"Item "+Date.now().toString().slice(-3)
 $list.append($("<li/>").text(t));bindList()
})
$("#removeLast").click(()=>{$list.children().last().remove()})
$("#clearAll").click(()=>{$list.empty()})

let idx=0,initSrc=imgSet[0]
$("#attrImg").attr("src",initSrc)
$("#swapImg").click(function(){idx=(idx+1)%imgSet.length;$("#attrImg").attr("src",imgSet[idx])})
$("#resetImg").click(function(){$("#attrImg").attr("src",initSrc)})

const initHref=$("#attrLink").attr("href")
$("#changeHref").click(function(){
 const v=$("#newHref").val().trim()||"https://example.com"
 $("#attrLink").attr("href",v).text(v)
})
$("#resetHref").click(function(){
 $("#attrLink").attr("href",initHref).text("Open jQuery CDN")
})

$("#liveForm").submit(function(e){e.preventDefault()})
$("#nameInput").on("input",function(){$("#liveName").text($(this).val()||"—")})
$("#emailInput").on("input",function(){$("#liveEmail").text($(this).val()||"—")})

const $box=$("#box")
const boxInit={left:14,top:14,width:64,height:64,opacity:1}
function resetBox(){$box.stop(true,true).css(boxInit)}
$("#growMove").click(()=>{$box.stop(true,true).animate({left:200,top:50,width:128,height:128},400)})
$("#resetBox").click(resetBox)

let seq=false
$("#seqAnim").click(function(){
 if(seq) return;seq=true
 $box.stop(true,true)
 .animate({left:260},300)
 .animate({top:140},300)
 .animate({width:44,height:44,opacity:.75},280)
 .animate(boxInit,300,()=>{seq=false})
})
$("#stopSeq").click(()=>{$box.stop(true);seq=false})

$("#comboAnim").click(()=>{$box.stop(true,true).animate({left:240,top:24,width:150,height:90,opacity:.5},360).animate({left:36,top:110,width:92,height:150,opacity:1},360)})

const $gallery=$("#gallery"),$lightbox=$("#lightbox"),$lightboxImg=$("#lightboxImg")
const thumbs=[svg("#2f5cff","#9bb9ff",150,96),svg("#26d07c","#a7f0c9",150,96),svg("#e5486e","#ffc2d0",150,96),svg("#ffb020","#ffe5b5",150,96)]
const full=[svg("#2f5cff","#9bb9ff",1200,800),svg("#26d07c","#a7f0c9",1200,800),svg("#e5486e","#ffc2d0",1200,800),svg("#ffb020","#ffe5b5",1200,800)]
thumbs.forEach((u,i)=>$gallery.append($("<img/>",{src:u,alt:"Thumb "+(i+1),"data-idx":i})))
$gallery.on("click","img",function(){const i=+$(this).data("idx");$lightboxImg.attr("src",full[i]);$lightbox.fadeIn(150)})
$lightbox.click(()=>{$lightbox.fadeOut(150)})

$("#accordion .acc-content").hide()
$("#accordion").on("click",".acc-title",function(){
 const p=$(this).closest(".acc-item")
 const c=p.find(".acc-content")
 if(c.is(":visible")) c.slideUp(200)
 else {p.siblings().find(".acc-content:visible").slideUp(200);c.slideDown(200)}
})

const $ball=$("#ball")
let bouncing=false,timer=null
function bounce(){
 if(!bouncing) return
 $ball.animate({top:220,left:740},460).animate({top:20,left:20},460,"swing",()=>{timer=setTimeout(bounce,20)})
}
$("#startBounce").click(function(){if(bouncing)return;bouncing=true;bounce()})
$("#stopBounce").click(function(){bouncing=false;clearTimeout(timer);$ball.stop(true)})

})
