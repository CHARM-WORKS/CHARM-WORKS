---
concept: delivery-date
summary: Read when changing address selection or delivery estimates. Skip changes to printed labels.
files:
  - { path: checkout.mjs, when: changeAddress|deliveryDate, role: resets checkout after a move }
---

# delivery-date

## Load this concept when

- Reviewing which choices can carry over to a different address.
- Changing when a delivery date is cleared or confirmed.

In this fictional store, two nearby addresses can ship from different warehouses. The North Pier warehouse delivers on Friday. South Pier gets its next delivery on Monday.

An earlier checkout kept Friday after a move to South Pier. Customers could complete an order for a day the new warehouse could never meet. Clearing the old estimate forces checkout to get a new one.

If someone wants to keep a date when both warehouses can meet it, ask who confirms availability at the new address. This example has no way to check that.
