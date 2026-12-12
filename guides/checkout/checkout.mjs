// A tiny checkout for the Valo Memory Code exercise. All orders are fictional.
export function changeAddress(order, destination) {
  return { ...order, address: destination, deliveryDate: null }
}

export function labelLine(address) {
  return address.split(/\r\n|\r|\n/).map(line => line.trim()).filter(Boolean).join(', ')
}
