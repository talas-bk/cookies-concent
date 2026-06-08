
const cookiesConteiner = document.querySelector('.container-cookies')


// 
document.addEventListener('DOMContentLoaded',() => {

      if (!localStorage.getItem(cookiesConteiner) || localStorage.clear(cookiesConteiner)) {
        cookiesConteiner.classList.remove('active')
      } else {
        cookiesConteiner.classList.remove('active')
      }
})

function cookies(e) {
    const likeBtn = document.querySelector('.button-cookies');
    const closeBtn = document.querySelector('.close');
    
    closeBtn.addEventListener('click', function (el) {
        if (el) {
            cookiesConteiner.classList.add('active');
            // alert('pls accept the cookies')
        }
     })
     
     likeBtn.addEventListener('click',()=>{
        localStorage.setItem(cookiesConteiner,'true');
        cookiesConteiner.classList.add('active')
     })
 }

 cookies()
