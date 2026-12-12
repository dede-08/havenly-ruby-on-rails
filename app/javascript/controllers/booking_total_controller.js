import { Controller } from "@hotwired/stimulus"

export default class extends Controller {
  static targets = [ "checkIn", "checkOut", "summary" ]
  static values = { price: Number }

  connect() {
    this.update()
  }

  update() {
    const checkIn = this.checkInTarget.value
    const checkOut = this.checkOutTarget.value

    if (!checkIn || !checkOut) {
      this.summaryTarget.textContent = "Elige tus fechas para ver el total"
      return
    }

    const nights = Math.round((new Date(checkOut) - new Date(checkIn)) / 86400000)

    if (nights <= 0) {
      this.summaryTarget.textContent = "La salida debe ser posterior a la llegada"
      return
    }

    const total = nights * this.priceValue
    this.summaryTarget.textContent = `${nights} ${nights === 1 ? "noche" : "noches"} × $${this.priceValue} = $${total.toFixed(2)}`
  }
}
