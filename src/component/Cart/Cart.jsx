import { FaArrowRight } from "react-icons/fa";
import { BiSolidCartDownload } from "react-icons/bi";
import "./Cart.css";
import { IoBagAdd } from "react-icons/io5";
import { Link } from "react-router-dom";
import { MdDeleteForever } from "react-icons/md";
import UseCart, { DISCOUNT_RATE, DELIVERY_FEE } from "../../hooks/UseCart";
import { formatPrice } from "../../utils/price";


function Cart() {
   const {
     cart_products,
     RemoveFromMyCart,
     HandelChangeAmount,
     subTotall,
     t_after_disc,
   } = UseCart();



  return (
    <div className="Cart">
      <div className="pageHeading py-3 w-100">
        <div className="container flex justify-content-between">
          <b className="fs-5">Cart Page</b>
          <div className="flex gap-3">
            <span>Home</span> <FaArrowRight />
            <span>
              Cart <BiSolidCartDownload />
            </span>
          </div>
        </div>
      </div>

      <div className="container cart-container">
        <div className="row">
          <div className="col-lg-3">
            <div className="summary-box">
              <h5>Order Summary</h5>
              <div className="summary-line">
                <span>Subtotal:</span>
                <span>{formatPrice(subTotall)}</span>
              </div>
              <div className="summary-line">
                <span>Discount:</span>
                <span>{Math.round(DISCOUNT_RATE * 100)}%</span>
              </div>
              <div className="summary-line">
                <span>Delivery:</span>
                <span>{formatPrice(DELIVERY_FEE)}</span>
              </div>
              <div className="summary-line coupon">
                <span>Coupon:</span>
                <span>Click</span>
              </div>
              <div className="summary-total">
                <b>Total:</b>
                <b>{formatPrice(t_after_disc)}</b>
              </div>
            </div>
          </div>

          <div className="col-lg-9">
            <div className="cart-items shadow-sm">
              <div className="cart-header">
                <span>Product</span>
                <span>Price</span>
                <span>Quantity</span>
                <span>Total</span>
              </div>

              {cart_products.length ? (
                cart_products.map((e, index) => {
                  let option = Array(
                    Math.min(Math.max(Number(e?.stock ?? 10), 1), 99)
                  )
                    .fill(0)
                    .map((_, i) => {
                      let index = i + 1;
                      return (
                        <option value={index} key={i}>
                          {index}
                        </option>
                      );
                    });
                  return (
                    <div className="cart-row" key={index}>
                      <div className="product-info">
                        <img src={e?.img ?? e?.thumbnail} alt="Product" />
                        <b>{e?.title}</b>
                      </div>

                      <span>{formatPrice(e?.price)}</span>
                      <div>
                        <select
                          className="form-select py-1"
                          value={e?.amount}
                          onChange={(event) =>
                            HandelChangeAmount(event, e?.title)
                          }
                        >
                          {option}
                        </select>
                      </div>
                      <span className="flex w-100 justify-content-between">
                        {formatPrice((Number(e?.price) || 0) * (Number(e?.amount) || 0))}
                        <span
                          className="fs-5"
                          style={{ cursor: "pointer" }}
                          onClick={() => RemoveFromMyCart(e?.title)}
                        >
                          <MdDeleteForever />
                        </span>
                      </span>
                    </div>
                  );
                })
              ) : (
                <div
                  className="fs-3  text-center flex-dir-col gap-4"
                  style={{ height: "500px", color: "var(--main-color) " }}
                >
                  Your cart is empty
                  <Link
                    to={"/products"}
                    className="fs-3 "
                    style={{ color: "var(--main-color) " }}
                  >
                    you can get some products <IoBagAdd />
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Cart;
