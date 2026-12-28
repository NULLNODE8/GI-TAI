# Example shop content plan

## Page: Products

**Intent**: Let customers finish ordering on their own, without messaging the owner.

Items follow `node:shop-card`, cap 99, cart follows `node:bottom-bar`.

**Convergence annotations**
- layout: node:shop-card
- state: empty-cart state
- validation: mobile format
- permission: customers see only their own order
- sync: orders land in the Sheet
- notification: new order emails the owner
- strength: 2
- exclude: no pagination
