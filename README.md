# Pricing Rules
Free delivery (0) for members (isMember === true) or orders of 50 or more (orderTotal >= 50).
Otherwise: 3 + 0.5 * distanceKm.

## Test Cases

1. Member (small order)
   - Inputs: orderTotal = 25, distanceKm = 8, isMember = true
   - Terminal output: on the house — shipping cost: 0 (total to pay: 25).

2. Large order (non-member)
   - Inputs: orderTotal = 61, distanceKm = 10, isMember = false
   - Terminal output: on the house - shipping cost: 0 (total to pay: 61).

3. Small order (non-member)
   - Inputs: orderTotal = 42, distanceKm = 6, isMember = false
   - Calculation: 3 + 6 * 0.5 = 6
   - Terminal output: paid delivery - shipping cost: 6 (total to pay: 48).

     შეცდომის მაგალითი და გამოსწორება
     შეცდომა: ReferenceError: False is not defined / const isMember = False — Js-ში boolean მნიშვნელობა პატარა ასოებით იწერება და მანდ ბევრჯერ შევცდი :დ 
     როგორ ვიპოვე: Node.js-ით ფაილის გაშვებისას, ტერმინალმა ზუსტი ხაზი და სვეტი მიჩვენა - js:3:18 
     როგორ გავასწორე: False  შევცვალე false -ით და სკრიპტი თავიდან გავუშვი
