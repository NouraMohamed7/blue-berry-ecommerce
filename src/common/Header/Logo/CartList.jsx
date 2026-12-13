import React from "react";
import "./Cartlist.css";
import { IoBagAdd, IoLockClosedSharp } from "react-icons/io5";
import UseCart, { DISCOUNT_RATE, DELIVERY_FEE } from "../../../hooks/UseCart";
import { formatPrice } from "../../../utils/price";
import { Link } from "react-router-dom";



function CartList({ showCart, handelShowCart }) {
  const {
    cart_products,
    RemoveFromMyCart,
    HandelChangeAmount,
    subTotall,
    discount,
    t_after_disc,
  } = UseCart();

  return (
    <div className={`cartList ${showCart ? "active" : ""}`}>
      <div className="smallCartProducts container">
        <div className="row flex w-100">
          <div className="col-lg-12">
            <div className="mycart m-3 w-100 ">
              <b>- my cart -</b>

              {cart_products.length === 0 ? (
                <div
                  className="fs-4 text-center flex-dir-col gap-4"
                  style={{ height: "300px", color: "var(--main-color) " }}
                >
                  Your cart is empty
                  <Link
                    to={"/products"}
                    className="fs-4 "
                    style={{ color: "var(--main-color) " }}
                  >
                    you can get some products <IoBagAdd />
                  </Link>
                </div>
              ) : (
                cart_products.map((product, index) => (
                  <div
                    key={index}
                    className="myCart1 border d-flex gap-4 p-3 rounded shadow-sm mb-3"
                  >
                    <img
                      src={product?.img ?? product?.thumbnail}
                      alt={product?.title}
                      className="product-img"
                      style={{
                        width: "80px",
                        height: "80px",
                        objectFit: "cover",
                      }}
                    />
                    <div className="d-flex flex justify-content-between flex-grow-1 ">
                      <div>
                        <b>{product?.title}</b>
                        <p className="m-0">
                          Price: <span>{formatPrice(product?.price)}</span>
                        </p>
                      </div>

                      <div className="d-flex align-items-center mt-1 gap-2">
                        <input
                          type="number"
                          value={product?.amount}
                          min={1}
                          className="form-control"
                          style={{ width: "60px" }}
                          onChange={(e) =>
                            HandelChangeAmount(e, product?.title)
                          }
                        />
                        <button
                          className="btn btn-sm btn-outline-danger w-max-content"
                          onClick={() => RemoveFromMyCart(product?.title)}
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}

              {/* الفاتورة */}
              {cart_products.length > 0 && (
                <>
                  <hr />
                  <div className="total p-2">
                    <div className="d-flex justify-content-between px-2 small">
                      <p className="m-0">Subtotal:</p>
                      <span>{formatPrice(subTotall)}</span>
                    </div>
                    <div className="d-flex justify-content-between px-2 mt-2 small">
                      <p className="m-0">
                        Discount ({Math.round(DISCOUNT_RATE * 100)}%) + Delivery:
                      </p>
                      <span>{formatPrice(discount + DELIVERY_FEE)}</span>
                    </div>
                    <div className="d-flex justify-content-between px-2 mt-2 fw-bold">
                      <p className="m-0">Total:</p>
                      <span>{formatPrice(t_after_disc)}</span>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        <IoLockClosedSharp className="closecartlist" onClick={handelShowCart} />
      </div>
    </div>
  );
}

export default CartList;
