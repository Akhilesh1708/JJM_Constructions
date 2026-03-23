function sendWhatsApp(){
let name=document.getElementById("name").value;
let phone=document.getElementById("phone").value;
let msg=document.getElementById("msg").value;

let url="https://wa.me/918894620555?text="
+encodeURIComponent(
"Name: "+name+
"\nPhone: "+phone+
"\nDetails: "+msg
);

window.open(url,"_blank");
}