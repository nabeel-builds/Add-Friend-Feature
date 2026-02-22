let h5 = document.querySelector("h5")
let btn = document.querySelector("#add")
let check = 0

btn.addEventListener('click', function () {
    if (check == 0) {
        btn.innerHTML = "Remove Friend"
        h5.innerHTML = "Friends"
        h5.style.color = "green"
        check = 1
    }
    else {
        btn.innerHTML = "Add Friend"
        h5.innerHTML = "Stranger"
        h5.style.color = "red"
        check = 0
    }
})