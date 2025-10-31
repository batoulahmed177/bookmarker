var sitename = document.getElementById("site_name");
var siteUrl = document.getElementById("site_url");
var tableform = document.getElementById("bookmarks_table")
var bookmarks = []
var dialouge = document.getElementById("dialouge")
if(localStorage.getItem('container')){
    bookmarks= JSON.parse(localStorage.getItem('container'))
    displayBookmarks();

}

function createitems(){
var items = {
    s_name : sitename.value,
    s_url : siteUrl.value
}

  bookmarks.push(items);
  localStorage.setItem('container',JSON.stringify(bookmarks))
  clearData();
displayBookmarks();
}

function clearData(){
  sitename.value = "";
 siteUrl.value= "";

}
 
function displayBookmarks() {
  var component=``;
  for(var i=0; i<bookmarks.length;i++){
    component+=`<tr>
         
        <td>${i+1}</td>
          <td>${bookmarks[i].s_name}</td>
          <td><button class="px-3 border rounded-2 text-white bg py-1" type="submit"><span class="px-1"><i class="fa-solid fa-eye icon"></i></span><a href="${bookmarks[i].s_url}">visit</a>
</button></td>
          <td><button onclick=" deleteBookmark(${i})" class="px-3 border rounded-2 text-white bg-danger py-1" type="submit"><span class="px-1"><i class="fa-solid fa-trash icon"></i></span>Delete</button></td>


     

      </tr>
     `
  }
  tableform.innerHTML=component;
}

function deleteBookmark(index) {

bookmarks.splice(index,1);
displayBookmarks();
localStorage.setItem("container",JSON.stringify(bookmarks))
}

function checkSitename(sitenameinput){
  var regexsitename=/^[a-zA-z]{5,20}$/;
  if(regexsitename.test(sitenameinput)){
     sitename.classList.remove('is-invalid');
     sitename.classList.add('is-valid');
          sitename.nextElementSibling.classList.add("d-none")


  }
  else{
     sitename.classList.remove('is-valid');
     sitename.classList.add('is-invalid');
     sitename.nextElementSibling.classList.remove("d-none")

  }

}
function checkSiteUrl(siteurlinput){
  var regexsiteurl=/(https)(\:\/\/).{3,10}$/;
   if(regexsiteurl.test(siteurlinput)){
     siteUrl.classList.remove('is-invalid');
     siteUrl.classList.add('is-valid');
     siteUrl.nextElementSibling.classList.add("d-none")

  }
  else{
         siteUrl.classList.add('is-invalid');
         siteUrl.classList.remove('is-valid');
              siteUrl.nextElementSibling.classList.remove("d-none")


  }
}

















