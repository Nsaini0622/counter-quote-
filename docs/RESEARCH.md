# Countertop Industry Research and Pricing Decisions

## 1. Research Objective

The objective of this research is to understand the primary cost drivers in countertop fabrication and translate them into a practical quotation tool.

The prototype focuses on preliminary customer estimates rather than manufacturing-ready drawings or final commercial quotations.

## 2. Industry Pricing Practices

Countertop quotations can include material, fabrication, installation, edge treatments, sink cutouts, and additional services.

Industry references describe several pricing approaches, including square-foot pricing, whole-slab pricing, linear-foot charges, and per-operation charges.

For this prototype, a simplified itemized model was selected to make the relationship between customer choices and quotation totals easy to understand.

## 3. Measurement Units

The application accepts dimensions in inches and converts them into appropriate pricing units.

- Area in square feet = Area in square inches / 144
- Length in linear feet = Length in inches / 12

Area-based charges are used for material, fabrication, and installation.

Linear-foot charges are used for finished edges.

Per-operation charges are used for corner modifications and sink cutouts.

## 4. Geometry Model

The application supports three predefined shapes.

### Rectangle

Area = Length × Width

### L Shape

Area = (Length × Depth) + ((Width − Depth) × Depth)

### U Shape

Area = (Length × Depth) + (2 × (Width − Depth) × Depth)

Length and width represent overall bounding dimensions, while depth represents the countertop leg depth.

Internally, the application represents each shape as a polygon and uses the shoelace formula for area calculation.

This approach avoids double-counting overlapping countertop sections and provides a foundation for supporting additional polygon shapes in the future.

## 5. Illustrative Pricing Rate Card

All rates are expressed in USD.

These values are prototype assumptions informed by industry pricing structures. They are not a quotation from a specific supplier or fabricator.

### Materials

| Material | Rate per sq ft |
|---|---:|
| Granite | $35 |
| Quartz | $45 |
| Marble | $60 |

The three material rates represent simplified pricing categories. Actual material costs depend on the selected slab, supplier, thickness, quality, and availability.

### Fabrication and Installation

| Service | Rate per sq ft |
|---|---:|
| Fabrication | $15 |
| Installation | $10 |

These are separate illustrative charges. Real shops may bundle these services into their material pricing.

### Edge Profiles

| Edge Profile | Rate per linear ft |
|---|---:|
| Eased | $0 |
| Beveled | $8 |
| Bullnose | $15 |
| Ogee | $25 |

Eased is treated as the standard included edge. More complex profiles incur additional fabrication charges.

Only user-selected finished edges contribute to the edge finishing charge.

### Corner Treatments

| Corner Type | Rate per corner |
|---|---:|
| Square | $0 |
| Rounded | $25 |
| Clipped | $20 |

Corner prices are demonstration assumptions representing additional shaping work.

Corner charges apply to modified outside corners with a positive applied corner size.

### Sink Cutouts

| Sink Type | Rate per cutout |
|---|---:|
| No sink | $0 |
| Drop-in | $100 |
| Undermount | $175 |
| Farmhouse | $250 |

These charges represent simplified fabrication operations and do not include the purchase price of the sink or plumbing services.

## 6. Quotation Formula

Total estimated price =

Material cost + Fabrication cost + Installation cost + Edge finishing cost + Corner modification cost + Sink cutout cost

Where:

- Material cost = Gross area × Material rate
- Fabrication cost = Gross area × Fabrication rate
- Installation cost = Gross area × Installation rate
- Edge finishing cost = Selected edge length × Edge profile rate
- Corner cost = Number of modified corners × Corner rate
- Sink cutout cost = Number of cutouts × Sink cutout rate

Each line item is rounded to two decimal places before the total is calculated.

## 7. Gross Area vs. Net Surface Area

Gross area represents the original countertop polygon before subtracting sink openings or modified corner areas.

Net surface area represents the remaining surface after these modifications.

The prototype charges material, fabrication, and installation using gross area because removed material still requires purchasing and fabrication.

This is a simplified estimation policy. A production system should support whole-slab pricing, material utilization, waste allowances, and shop-specific rules.

## 8. Example Quotation

Configuration:

- Shape: Rectangle
- Length: 120 inches
- Width: 25 inches
- Material: Quartz
- Finished edge: E3
- Edge profile: Bullnose
- Corner type: Square
- Sink type: Undermount
- Sink size: 30 × 18 inches

Gross area:

120 × 25 / 144 = 20.8333 sq ft

Finished edge length:

120 / 12 = 10 linear ft

Sink cutout area:

30 × 18 / 144 = 3.75 sq ft

Net surface area:

20.8333 − 3.75 = 17.0833 sq ft

| Item | Calculation | Amount |
|---|---|---:|
| Quartz material | 20.8333 × $45 | $937.50 |
| Fabrication | 20.8333 × $15 | $312.50 |
| Installation | 20.8333 × $10 | $208.33 |
| Bullnose edge | 10 × $15 | $150.00 |
| Square corners | No additional charge | $0.00 |
| Undermount cutout | 1 × $175 | $175.00 |
| **Estimated total** | | **$1,783.33** |

The calculations use full-precision area values internally.

## 9. Design and Engineering Decisions

### SVG Visualization

SVG was selected because the supported countertop shapes can be represented using lightweight vector geometry.

It supports proportional rendering, interactive edges, dimension labels, and scalable visualization without requiring a heavy CAD library.

### Modular Calculation Logic

Geometry, customization, and pricing calculations are implemented as separate utility modules.

This allows calculation logic to be tested independently of the React components.

### JSON-Based Persistence

The countertop configuration and quotation snapshot are stored as JSON within the existing Job model.

This keeps the prototype compatible with the starter application's architecture and reduces database complexity.

### Input Validation

The application validates dimensions, leg depth, sink positioning, and pricing options before generating or saving a quotation.

The sink clearance rule is a demonstration constraint and is not a certified fabrication standard.

## 10. Research Limitations

- The research is based on publicly available industry references.
- The rates have not been validated through direct supplier quotations.
- No direct interview with a countertop fabricator was conducted.
- Regional price differences are not modeled.
- Material thickness, slab utilization, waste, taxes, transportation, and plumbing are excluded.
- Shop-specific fabrication and installation requirements require further validation.

## 11. References

Research references reviewed with AI assistance:

1. Stonify — Countertop Pricing Methods  
   https://www.stonify.io/resources/industry-knowledge/pricing-methods

2. Stonify — Pricing Add-Ons  
   https://www.stonify.io/resources/industry-knowledge/pricing-add-ons

3. Schillings — Quickship Countertop Brochure  
   https://schillings.com/wp-content/uploads/Quickship-Countertop-Brochure.pdf#page=11

4. SlabWise — Contractor Pricing Sheet  
   https://slabwise.com/checklist/contractor-pricing-sheet

These references support the general pricing structure and commercial context. The prototype rate card is an independent simplified model and should not be interpreted as the exact pricing of any referenced business.