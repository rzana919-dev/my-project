 function validateProduct() {

 let name = document.getElementById("name").value;
 let price = document.getElementById("price").value;
 let image = document.getElementById("image").value;

 if(name == ""){
   alert("Enter product title");
   return false;
 }

 if(price <= 0){
   alert("Invalid price");
   return false;
 }

 if(image == ""){
   alert("Please upload image");
   return false;
 }

 return true;
}