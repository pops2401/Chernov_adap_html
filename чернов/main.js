const buttonMenu = document.querySelector('.mobile-navigation__header-button')
const mobilenavigation = document.querySelector('.mobile-navigation')
buttonMenu.addEventListener('click', buttonMenuCliked)

function buttonMenuCliked() {
    mobilenavigation.classList.toggle('opened')

}