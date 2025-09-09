const getuser = async () => {
    try {
        const res = await fetch('http://localhost:3000/users')
        const req = await res.json()

        let wrapper = document.querySelector('.wrapper')
        req.forEach(e => {
            let card = document.createElement('div')
            card.classList = 'card'
            card.innerHTML = `
            <img src="${e.photo}" alt="">
                  <h1 class="name">${e.name}</h1>
                    <h2 class="age">${e.age}</h2>
            `
            wrapper.append(card)
        });

    } catch (e) {
        console.error(e + 'xatolik keldi');

    } finally {
        console.log('malumot keldi');

    }
}
getuser()

let postbtn = document.querySelector('.post')


postbtn.addEventListener('click', () => {

    const postUser = async () => {
        let nameInput = document.querySelector('.name')
        let ageInput = document.querySelector('.age')
        let photo = document.querySelector('.photo')
        let photoValue = photo.value
        let valueName = nameInput.value
        let valueAge = ageInput.value
        const postfetch = await fetch("http://localhost:3001/users", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(
                {
                    name: valueName,
                    age: valueAge,
                    photo: photoValue
                }
            )

        })

    }
    postUser()
})

