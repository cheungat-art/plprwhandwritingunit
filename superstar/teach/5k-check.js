const check={"42": {"title": "Capital letters: check 1", "sequence": ["F", "E", "D", "P", "B", "R", "N", "M", "H", "K", "L", "U", "V"]}, "43": {"title": "Capital letters: check 2", "sequence": ["W", "X", "Y", "Z", "C", "O", "Q", "G", "S", "A", "I", "T", "J"]}, "44": {"title": "Small letters: check 1", "sequence": ["c", "o", "s", "v", "w", "t", "a", "d", "g", "q", "u", "i", "e"]}, "45": {"title": "Small letters: check 2", "sequence": ["l", "k", "y", "j", "p", "r", "n", "m", "h", "b", "f", "x", "z"]}, "46": {"title": "Numbers: check", "sequence": ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10"]}, "47": {"title": "One more number", "sequence": ["0"]}}, n=new URLSearchParams(location.search).get("page"), base="./index.html?book=5k&edition=standard", id=k=>document.getElementById(k);
id("back").href=base+"&picker=1";
if(Object.hasOwn(check,n)){
 id("title").textContent=check[n].title;id("teacher").hidden=false;let count=0;
 for(const s of check[n].sequence){const li=document.createElement("li");li.textContent=s;id("cues").append(li);count++;}
 if(Number(n)<47){id("next").href="?page="+(Number(n)+1);id("next").hidden=false;}
}else{id("title").textContent="Choose a handwriting activity";document.querySelector("main > p").hidden=true;}
