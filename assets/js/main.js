let baseUrl = "https://vica-post-api.vercel.app/api/posts";
// Get Dom Elements
const postModal = document.querySelector(".post-modal");
const editeModal = document.querySelector(".edite-modal");
const tbody = document.querySelector("tbody")
const formAdd  = document.querySelector(".post-modal form")
const formEdite  = document.querySelector(".edite-modal form")
const nameInput = document.querySelector("#nameInput")
const descInput= document.querySelector("#descInput")
const newNameInput = document.querySelector("#newNameInput")
const newDescInput= document.querySelector("#newDescInput")
// Toggle Post Modal
function togglePostModal() {
  postModal.classList.toggle("post-modal-active");
}
//Toggle Edite Modal
function toggleEditeModal() {
  editeModal.classList.toggle("edite-modal-active");
}
let posts =[] 
let  editingId = null
//Fetch and Display All Posts
async function displayPosts(){
  await fetch(baseUrl)
  .then(res => res.json())
  .then(res => {
    console.log(res)
    posts = res
  })
.catch(err => console.log(err))
tbody.innerHTML =""
// if No Posts Found
if(posts.length == 0){
  tbody.innerHTML =` <tr>
          <td colspan = "4" style ="text-align:center">Not Found Posts</td>
        </tr>
  `
}
else{
  // render post in tabel
  posts.forEach(post => {
  tbody.innerHTML +=`
    <tr>
          <td>${post.id}</td>
          <td>${post.title}</td>
          <td>${post.description}</td>
          <td class="table-actions">
            <button  onclick ="editePost(${post.id})">
              <img src="./assets/imgs/edit.svg" alt="edit-icon" />
            </button>
            <button class="delete-btn" onclick ="deletePost(${post.id})">
              <img src="./assets/imgs/trash.svg" alt="delete-icon" />
            </button>
          </td>
        </tr>
  `
}
)}
}
// Add a New Post
function addPost(e) {
    e.preventDefault()
    const newPost = {
      title : nameInput.value ,
      description: descInput.value
    }
    console.log(newPost)
    fetch(baseUrl , {
      method : "POST" ,
      headers :{
        "Content-Type" :"application/json"
      },
      body :JSON.stringify(newPost)
    })
    .then(res => res.json())
    .then(res => {
      console.log(res)
      togglePostModal()
      displayPosts()
      nameInput.value=""
      descInput.value =""
    })
    .catch(err =>console.log(err))
  }
//Open Edite Model and fill with Post data
async function editePost(id){
  try{
  let res = await fetch(`${baseUrl}/${id}}`)
  const post = await res.json()
  newNameInput.value=post.title
  newDescInput.value = post.description
  editingId= id
  toggleEditeModal()
}catch(err){
  console.log(err)
}}
// Submit edited  description
function submiteHandler(e) {
  e.preventDefault()
const updatePost ={ 
    description: newDescInput.value
}
  fetch(`${baseUrl}/${editingId}` , {
    method : "PUT" ,
    headers :{
      "Accept" :"application/json",
      "Content-Type" : "application/json"
  } ,
    body: JSON.stringify(updatePost)
  })
  .then(res => res.json())
  .then(res => {
    console.log(res)
      toggleEditeModal()
      displayPosts()
      })
  .catch(err => console.log(err))
  }
// Delete a Post By Id
function deletePost(id) {
  fetch(`${baseUrl}/${id}`, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json"
    }
  }
  )
    .then(res => res.json())
    .then(res => {
      console.log(res);
      displayPosts();
    })
    .catch(err => console.log(err));
}
// Call Function
formAdd.addEventListener("submit" ,addPost)
formEdite.addEventListener("submit" , submiteHandler)
displayPosts()