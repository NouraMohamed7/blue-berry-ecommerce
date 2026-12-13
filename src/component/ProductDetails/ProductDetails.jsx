import { FaArrowRight, FaRegStar, FaStar, FaStarHalfAlt } from "react-icons/fa";
import "./ProductDetails.css";
import { FaHandPointRight } from "react-icons/fa";
import { useContext, useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { displayProductContext } from "../../context/DisplayProductsContext";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import axios from "axios";
import { cartContext } from "../../context/CartContext";
import { compareContext } from "../../context/CompareContext";
import { wishListContext } from "../../context/WishListContext";
import Loading from "../loading/Loading";
import { formatPrice } from "../../utils/price";

const STARS = [1, 2, 3, 4, 5];

function ProductDetails() {
  const navigate = useNavigate();
  const { products, namesOfCategory, loading } = useContext(displayProductContext);
  const { AddToMyCart } = useContext(cartContext);
  const { AddToCompare } = useContext(compareContext);
  const { AddToWishlist } = useContext(wishListContext);

  const [detailsOfPro, setDetailsOfPro] = useState(null);
  const [mainImage, setMainImage] = useState(null);
  const [status, setStatus] = useState("loading");
  const { title } = useParams();

  useEffect(() => {
    if (loading) return undefined;

    let cancelled = false;

    const fromCatalogue = products?.find((item) => item.title === title);
    if (fromCatalogue) {
      setDetailsOfPro(fromCatalogue);
      setMainImage(null);
      setStatus("found");
      return () => {
        cancelled = true;
      };
    }

    // Products opened from a category page are not part of the main catalogue,
    // so look for them in the category endpoints.
    const findInCategories = async () => {
      for (const category of namesOfCategory ?? []) {
        try {
          const { data } = await axios.get(category.url);
          const found = data?.products?.find((item) => item.title === title);
          if (found) {
            if (!cancelled) {
              setDetailsOfPro(found);
              setMainImage(null);
              setStatus("found");
            }
            return;
          }
        } catch {
          // A category endpoint being down should not break this page.
        }
      }
      if (!cancelled) setStatus("missing");
    };

    findInCategories();
    return () => {
      cancelled = true;
    };
  }, [title, products, namesOfCategory, loading]);

  const changeMainImage = (e) => {
    setMainImage(e.target.src);
  };

  const originHaver = (e) => {
    const ele = e.target;
    const p = window.event;
    if (!p) return;
    ele.style.transformOrigin = `${p.offsetX}px ${p.offsetY}px`;
  };

  if (loading || status === "loading") {
    return <Loading status={"componant"} />;
  }

  if (status === "missing") {
    return (
      <div className="ProductDetails">
        <div className="container my-5 text-center flex-dir-col gap-3">
          <b className="fs-4">We could not find this product</b>
          <p className="m-0">
            It may have been removed from the catalogue.
          </p>
          <Link to={"/products"} className="btn btn-outline-dark">
            Back to all products
          </Link>
        </div>
      </div>
    );
  }

  // Local products rate out of 100, the public demo API rates out of 5.
  const rawRating = Number(detailsOfPro?.rating) || 0;
  const rating = rawRating > 5 ? rawRating / 20 : rawRating;
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating - fullStars >= 0.5;
  const description =
    detailsOfPro?.description ?? detailsOfPro?.discription ?? "";

  return (
    <div className="ProductDetails ">
      <div className="pageHeading py-3 w-100 mb-5">
        <div className="container flex justify-content-between">
          <b className="fs-5">Details Page</b>
          <div className="flex gap-3">
            <span>Home</span> <FaArrowRight />
            <span>details</span>
          </div>
        </div>
      </div>
      <div className="container my-5">
        <div className="row ">
          <div className="col-lg-4">
            <div className="container-pro-img  shadow flex-dir-col gap-4 h-75 mt-4 ">
              <div className="mainImg" onMouseMove={originHaver}>
                <img
                  src={
                    mainImage ?? (detailsOfPro?.img || detailsOfPro?.thumbnail)
                  }
                  alt={detailsOfPro?.title}
                  className="w-100 h-100"
                />
              </div>

              <Swiper
                spaceBetween={10}
                slidesPerView={3}
                autoplay={{ delay: 2500, disableOnInteraction: false }}
                modules={[Autoplay]}
                className="imgs-view flex gap-2 w-100"
                loop={true}
              >
                {detailsOfPro?.images?.map((e, index) => (
                  <SwiperSlide key={index}>
                    <div style={{ cursor: "pointer" }}>
                      <img
                        src={e}
                        alt=""
                        width={100}
                        height={100}
                        onClick={changeMainImage}
                      />
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </div>

          <div className="col-lg-8">
            <div className="container-pro-details flex-dir-col gap-5 px-4">
              <div className="theCategory w-100 text-center fs-5">
                ( {detailsOfPro?.category})
              </div>
              <div className="theName w-100 ">
                <b>{detailsOfPro?.title}</b>
              </div>
              <div className="theRate w-100 flex justify-content-start  gap-4">
                <div className="stars flex gap-1 m-0 ">
                  {STARS.map((star) =>
                    star <= fullStars ? (
                      <FaStar key={star} />
                    ) : star === fullStars + 1 && hasHalfStar ? (
                      <FaStarHalfAlt key={star} />
                    ) : (
                      <FaRegStar key={star} />
                    )
                  )}
                </div>
                <span>{rating.toFixed(1)} / 5</span>
              </div>
              <div className="theDiscription w-100">
                <p className="m-0">{description}</p>
              </div>
              <div className="thePrice w-100 ">{formatPrice(detailsOfPro?.price)}</div>
              <div className="theCompare w-100">
                <button
                  className="btn btn-success"
                  onClick={() => AddToCompare(detailsOfPro)}
                >
                  Compare
                </button>{" "}
                -{" "}
                <button
                  className="btn btn-danger"
                  onClick={() => {
                    AddToWishlist(detailsOfPro);
                    navigate("/wishlist");
                  }}
                >
                  Wishlist
                </button>
              </div>

              <div className="theAddition w-100">
                <button
                  className="btn btn-primary w-50"
                  onClick={() => AddToMyCart(detailsOfPro)}
                >
                  Add To Cart
                </button>
              </div>
              <div className="toTheCart w-100">
                <button className="btn" onClick={() => navigate("/cart")}>
                  <FaHandPointRight /> go to Cart Page
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
