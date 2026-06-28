let pname=document.getElementById("pname")
let follow=document.getElementById("follow")
let bio=document.getElementById("bio")
let reps=document.getElementById("repos")
const input=document.getElementById("userinp")
const btn=document.getElementById("submitbtn")
let profpic=document.getElementById("profilephoto")
const profilecard=document.getElementById("profilecard")
const darkmode=document.getElementById("darkmode")
const horn=document.getElementById("horn")
let darkness=false;
let body=document.body
const hornsound=new Audio("bitgitaud.mp3")




async function getGitHubUser(username) {
  const response = await fetch(`https://api.github.com/users/${username}`);
  const data = await response.json();
   if (!response.ok) {
        alert("User not found!");
        return;   
    }
  const repoResponse = await fetch(`https://api.github.com/users/${username}/repos`);
  const repos = await repoResponse.json();
  console.log(data)


 
  console.log(repos)
  profpic.src=data.avatar_url
  pname.textContent=`${data.name}`
  follow.textContent=`${data.followers} Followers`+`    ${data.following} Following`
  bio.textContent=`Bio: ${data.bio || "no bio available"}`
  reps.innerHTML=`PUBLIC REPOS: ${data.public_repos}
                        <br><br>LATEST REPOS: <ul>
                                             <li>${repos[0]?.name || "NO REPOS"}</li>
                                             <li>${repos[1]?.name || "NO MORE REPOS"}</li>
                                             <li>${repos[2]?.name || "NO MORE REPOS"}</li>
                                             <li>${repos[3]?.name || "NO MORE REPOS"}</li>
                                             </ul>
                         Email: ${data.email || "not public"}
                         <br><br>
                         <a href="${data.html_url}" id="gitlink">GITHUB</a>`
profilecard.classList.remove('hidden')                         
  
}

btn.onclick=function(){
  getGitHubUser(input.value);
  
};


darkmode.addEventListener('click',function(){
      if(darkness==false){
        darkness=true;
        body.classList.add("darkclass")
        body.classList.remove("lightclass")
      }
      else{
        darkness=false;
        body.classList.remove("darkclass")
        body.classList.add("lightclass")
      }
})

horn.addEventListener('click',function(){
  hornsound.currentTime=0;
  hornsound.play()
})