document.addEventListener("DOMContentLoaded", () => {
    let likes = document.querySelectorAll(".like",)
    likes.forEach(like => {
        // console.log(like)
        like.addEventListener("click", async () => {
            let indexid = like.getAttribute("data-index")
            let postid = document.getElementById(`postid${indexid}`).value
            console.log(postid)
            let response = await fetch("/auth/post/like", {
                method: "POST",
                headers: {
                    "content-type": "application/json"
                },
                body: JSON.stringify({ postid: postid })
            })
            let data = await response.json()
            if (response.status == 200) {
                console.log(data.result);
            }
        })
    })
    let dlts = document.querySelectorAll(".delete",)
    dlts.forEach(dl => {
        // console.log(dl)
        dl.addEventListener("click", async () => {
            let indexid = dl.getAttribute("data-index")
            let postid = document.getElementById(`postid${indexid}`).value
            let response = await fetch("/auth/post/delete", {
                method: "DELETE",
                headers: {
                    "content-type": "application/json"
                },
                body: JSON.stringify({ id: postid })
            })


            let data = await response.json()
            if (data.success) {
                let parent = dl.parentElement.parentElement.parentElement
                parent.remove();
            }
            console.log(data);

        })
    })
    let edts = document.querySelectorAll(".edit",)
    let form = document.querySelector("form")
    console.log(form)
    edts.forEach(ed => {

        ed.addEventListener("click", async () => {
            form.style.display = "block"
            let indexid = ed.getAttribute("data-index")
            let postid = document.getElementById(`postid${indexid}`).value
            console.log(postid)
            let parent=ed.parentElement.parentElement.parentElement
            let postName=parent.querySelector(".caption")
            let imagesrc=parent.querySelector("img")
            let postname=document.getElementById("postname")
            let imgurl=document.getElementById("imgurl")
            let postId=document.getElementById("postId")
            let isPublic=document.getElementById("isPublic")
            isPublic.checked=true
            postname.value=postName.textContent
            imgurl.value=imagesrc.src
            postId.value=postid


        })
    })
    const likeButtons = document.querySelectorAll('.like-btn');

    likeButtons.forEach(button => {
        button.addEventListener('click', function () {

            this.classList.toggle('liked');

            const icon = this.querySelector('i');
            if (this.classList.contains('liked')) {

                icon.classList.remove('ri-heart-line');
                icon.classList.add('ri-heart-fill');
            } else {

                icon.classList.remove('ri-heart-fill');
                icon.classList.add('ri-heart-line');
            }
        });
    });


});

