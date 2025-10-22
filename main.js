const openButton = document.querySelector('.open')
const alertBox = document.querySelector('.alert')
const closeButton = document.querySelector('.close')
const badgeText = document.querySelector('.badge')

closeButton.addEventListener('click', () => {
    alertBox.classList.add('alert--hidden')
    badgeText.textContent = 'invisible'
    openButton.disabled = false
})
openButton.addEventListener('click', () => {
    alertBox.classList.remove('alert--hidden')
    badgeText.textContent = 'visible'
    openButton.disabled = true
})