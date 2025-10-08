class AdNode {
  constructor(name) {
    this.name = name
    this.next = null
  }
}
class CarouselAds {
  constructor() {
    this.head = null
    this.tail = null
  }
  addAd(adName) {
    const node = new AdNode(adName)
    if (!this.head) {
      this.head = node
      this.tail = node
      node.next = this.head
    } else {
      this.tail.next = node
      node.next = this.head
      this.tail = node
    }
  }
  removeAd(adName) {
    if (!this.head) return
    let curr = this.head
    let prev = this.tail
    if (this.head.name === adName) {
      if (this.head === this.tail) {
        this.head = null
        this.tail = null
        return
      }
      prev.next = this.head.next
      this.head = this.head.next
      return
    }
    do {
      if (curr.name === adName) {
        prev.next = curr.next
        if (curr === this.tail) this.tail = prev
        return
      }
      prev = curr
      curr = curr.next
    } while (curr !== this.head)
  }
  showAds() {
    if (!this.head) {
      console.log("No ads available")
      return
    }
    let result = []
    let curr = this.head
    do {
      result.push(curr.name)
      curr = curr.next
    } while (curr !== this.head)
    console.log(result.join(" -> "))
  }
  rotateAndShow(k) {
    if (!this.head) {
      console.log("No ads to rotate")
      return
    }
    let curr = this.head
    for (let i = 0; i < k; i++) {
      curr = curr.next
    }
    console.log(`Current Ad: ${curr.name}`)
  }
}
const ads = new CarouselAds()
ads.addAd("Nike")
ads.addAd("Adidas")
ads.addAd("Puma")
ads.addAd("Reebok")
ads.showAds()
ads.rotateAndShow(5)
ads.removeAd("Puma")
ads.showAds()
ads.rotateAndShow(3)

// Nike -> Adidas -> Puma -> Reebok
// Current Ad: Adidas
// Nike -> Adidas -> Reebok
// Current Ad: Nike
