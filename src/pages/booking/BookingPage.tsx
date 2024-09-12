import React, { useCallback, useState } from "react"
import { DraftJsRenderer } from "@/utils/DraftJsRenderer"
import clsx from "clsx"
import { Button } from "@/components/button/Button"
import { useProductCategories } from "./useBookingData"

const BookingPage = () => {
  const [selectedProducts, setSelectedProducts] = useState<string[]>([])
  const { productCategories } = useProductCategories()

  const handleBookTicket = useCallback(() => {}, [])

  const handleProductSelection = (productCode: string) => {
    setSelectedProducts((prevSelected) =>
      prevSelected.includes(productCode)
        ? prevSelected.filter((code) => code !== productCode)
        : [...prevSelected, productCode]
    )
  }

  return (
    <div className="booking-page">
      <div className="booking-title">
        <h1 className="fw-bold">CHOOSE YOUR TICKET</h1>
      </div>
      <div className="ticket-options">
        {productCategories &&
          productCategories.length > 0 &&
          productCategories
            .sort((a, b) => a.order - b.order)
            .map((category) => (
              <div key={category.code}>
                {category.name === "TRACK ACCESS" ? (
                  <>
                    <h4 className="fw-bold">
                      CHOOSE YOUR <br />
                      TRACK ACCESS
                    </h4>
                  </>
                ) : (
                  <>
                    <h4 className="fw-bold pt-1 pb-4">{category.name}</h4>
                  </>
                )}

                <div
                  className={clsx("mt-3", "ticket-card", {
                    "pt-1": category.order === 2,
                    "pt-6": category.order !== 2,
                  })}
                >
                  <div className="ticket-price">
                    {category.products
                      .sort((a, b) => a.order - b.order)
                      .map((product) => (
                        <>
                          {category.order === 2 ? (
                            <>
                              <div key={product.code}>
                                <div
                                  className="d-flex flex-row justify-content-between align-items-center"
                                  style={{
                                    borderBottom: "1px solid black",
                                  }}
                                >
                                  <h4 className="fw-bold ps-4">
                                    {product.name.toUpperCase()}
                                  </h4>

                                  <div className="d-flex flex-grow-1 justify-content-end align-items-center py-1">
                                    <h3 className="mb-1">AED</h3>
                                    <h2 className="mb-0 me-2">
                                      {product.price}
                                    </h2>
                                  </div>
                                  <div className="form-check pe-3">
                                    <input
                                      type="checkbox"
                                      className="custom-checkbox-as-radio"
                                      id={`product-${product.code}`}
                                      checked={selectedProducts.includes(
                                        product.code
                                      )}
                                      onChange={() =>
                                        handleProductSelection(product.code)
                                      }
                                    />
                                  </div>
                                </div>
                              </div>
                            </>
                          ) : (
                            <>
                              <div className="ticket-price">
                                {category.products
                                  .sort((a, b) => a.order - b.order)
                                  .map((product) => (
                                    <div key={product.code}>
                                      <h4 className="fw-bold">
                                        {product.name}
                                      </h4>
                                      <div className="d-flex flex-row justify-content-center">
                                        <h3>AED</h3>
                                        <h2 className="ps-1">
                                          {product.price}
                                        </h2>
                                      </div>
                                    </div>
                                  ))}
                              </div>
                            </>
                          )}
                        </>
                      ))}
                  </div>

                  {category.order !== 2 && (
                    <Button
                      id="book-ticket"
                      size="sm"
                      className={clsx(
                        "text-white px-3 mb-1 ms-1 rounded-pill mb-10",
                        category.order === 1
                          ? "booking-btn"
                          : "booking-btn-gold"
                      )}
                      onClick={handleBookTicket}
                      type="button"
                      variant="text"
                    >
                      BOOK YOUR TICKET
                    </Button>
                  )}
                  <ul className="ticket-details">
                    <DraftJsRenderer>{category.instructions}</DraftJsRenderer>
                  </ul>
                  {category.order === 2 && (
                    <Button
                      id="book-ticket"
                      size="sm"
                      className={clsx(
                        "text-white fw-bolder px-3 mb-1 ms-1 rounded-pill",
                        "booking-btn-rainbow"
                      )}
                      onClick={handleBookTicket}
                      type="button"
                      variant="text"
                    >
                      BOOK YOUR TICKET
                    </Button>
                  )}
                </div>
              </div>
            ))}
      </div>
    </div>
  )
}

export default BookingPage
