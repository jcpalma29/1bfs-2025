import React from "react";
import { ProductCategoryModel } from "@/components/models/ProductCategoryModel";
import { EVENT_CODE } from "@/config/env";
import { useOnChange } from "@/hooks/useOnChange";

export const BookingPage = () => {
  useOnChange(EVENT_CODE, () => {
    if (EVENT_CODE) {
      // Call API for product categories
      return true;
    }
  });

  const getProducts: ProductCategoryModel[] = [
    {
      code: "3C6MDQ",
      name: "ALL ACCESS",
      slug: "",
      description: "",
      startedAt: "2025-01-10T20:00:00.000Z",
      endedAt: "2025-01-13T19:59:59.000Z",
      instructions: `3 days access to: Track-specific sessions, Track-specific workshops, Networking opportunities, 10% discount on off-summit events, 10% discount on closing ceremony`,
      updatedAt: "2024-09-10T05:44:03.000Z",
      order: 1,
      products: [
        {
          code: "PRD6LIK8U",
          name: "ALL ACCESS",
          price: 1500,
          qty: 1,
          startedAt: "2025-01-10T20:00:00.000Z",
          endedAt: "2025-01-13T19:59:59.000Z",
          isSeated: false,
          isConsumable: false,
          isConvertable: false,
          isTimeslot: false,
          isAddon: false,
          type: "card",
          isPod: false,
          isPodc: false,
          updatedAt: "2024-09-10T05:37:50.000Z",
          order: 1,
        },
      ],
    },
    {
      code: "TGA6YP",
      name: "VIP ACCESS",
      slug: "",
      description: "",
      startedAt: "2025-01-10T20:00:00.000Z",
      endedAt: "2025-01-13T19:59:59.000Z",
      updatedAt: "2024-09-10T05:36:07.000Z",
      order: 3,
      products: [
        {
          code: "PRD16LMY6",
          name: "VIP ACCESS",
          price: 10000,
          qty: 1,
          startedAt: "2025-01-10T20:00:00.000Z",
          endedAt: "2025-01-13T19:59:59.000Z",
          isSeated: false,
          isConsumable: false,
          isConvertable: false,
          isTimeslot: false,
          isAddon: false,
          type: "card",
          isPod: false,
          isPodc: false,
          updatedAt: "2024-09-10T05:37:38.000Z",
          order: 1,
        },
      ],
    },
    {
      code: "HGGD5B",
      name: "CHOOSE YOUR TRACK ACCESS",
      slug: "",
      description: "",
      startedAt: "2025-01-10T20:00:00.000Z",
      endedAt: "2025-01-13T19:59:59.000Z",
      updatedAt: "2024-09-10T05:36:23.000Z",
      order: 2,
      products: [
        {
          code: "PRD6AHL5T",
          name: "CONTENT",
          price: 250,
          qty: 1,
          startedAt: "2025-01-10T20:00:00.000Z",
          endedAt: "2025-01-13T19:59:59.000Z",
          isSeated: false,
          isConsumable: false,
          isConvertable: false,
          isTimeslot: false,
          isAddon: false,
          type: "card",
          isPod: false,
          isPodc: false,
          updatedAt: "2024-09-10T05:38:35.000Z",
          order: 1,
        },
        {
          code: "PRD4JM5ML",
          name: "ECONOMY",
          price: 250,
          qty: 1,
          startedAt: "2025-01-10T20:00:00.000Z",
          endedAt: "2025-01-13T19:59:59.000Z",
          isSeated: false,
          isConsumable: false,
          isConvertable: false,
          isTimeslot: false,
          isAddon: false,
          type: "card",
          isPod: false,
          isPodc: false,
          updatedAt: "2024-09-10T05:39:02.000Z",
          order: 2,
        },
        {
          code: "PRDW1AIS6",
          name: "TECHNOLOGY",
          price: 250,
          qty: 1,
          startedAt: "2025-01-10T20:00:00.000Z",
          endedAt: "2025-01-13T19:59:59.000Z",
          isSeated: false,
          isConsumable: false,
          isConvertable: false,
          isTimeslot: false,
          isAddon: false,
          type: "card",
          isPod: false,
          isPodc: false,
          updatedAt: "2024-09-10T05:39:31.000Z",
          order: 3,
        },
      ],
    },
  ];

  return (
    <div className="booking-page">
      <div className="booking-title">
        <h1>CHOOSE YOUR TICKET</h1>
      </div>
      <div className="ticket-options">
        {getProducts
          .sort((a, b) => a.order - b.order)
          .map((category) => (
            <div key={category.code}>
              {category.order === 2 ? (
                <>
                  <h5>{category.name}</h5>
                </>
              ) : (
                <>
                  <h2>{category.name}</h2>
                </>
              )}

              <div className="ticket-card">
                <div className="ticket-price">
                  {category.products
                    .sort((a, b) => a.order - b.order)
                    .map((product) => (
                      <div key={product.code}>
                        <h4>{product.name}</h4>
                        <h3>AED {product.price}</h3>
                      </div>
                    ))}
                </div>
                <ul className="ticket-details">
                  {category.instructions?.split(", ").map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
                {/* Only one button per product category */}
                <button className="book-ticket-button">BOOK YOUR TICKET</button>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
};
