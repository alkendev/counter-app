let count = 0
const incrementButton = document.getElementById("increment")
const resetButton = document.getElementById("reset")
const decrementButton = document.getElementById("decrement")
const countElement = document.getElementById("count")
const userName = document.getElementById("name")

updateColor()

window.onload = () => {
  if (localStorage.getItem("count") !== null) {
    count = parseInt(localStorage.getItem("count"))
    countElement.textContent = count
    updateColor()
  }
}

function updateColor() {
  if (count === 0) {
    countElement.className = "red"
  } else if (count > 0) {
    countElement.className = "green"
  }
}

incrementButton.addEventListener("click", () => {
  countElement.textContent = ++count
  localStorage.setItem("count", count)
  updateColor()
})

resetButton.addEventListener("click", () => {
  count = 0
  localStorage.setItem("count", count)
  countElement.textContent = count
  updateColor()
})

decrementButton.addEventListener("click", () => {
  if (count > 0) {
    countElement.textContent = --count
  }
  localStorage.setItem("count", count)
  updateColor()
})
