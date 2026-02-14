const aHref = document.getElementById('a-href')
const email = document.getElementById('email')
const small = document.getElementById('small')
const regex = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/
aHref.addEventListener('click', (e) => {
    e.preventDefault()
    const value = email.value.trim()

    if (value === '') {
        small.classList.remove('small-show')
    } else if (!regex.test(value)) {
        small.classList.add('small-show')
        email.classList.add('error')
    } else {
        small.classList.remove('small-show')
        window.open('sent.html', '_self')
   

    }
})
email.addEventListener('input', () => {
    const value = email.value.trim()
    if (regex.test(value)) {
        small.classList.remove('small-show')
        email.classList.add('no-error')


    }
})