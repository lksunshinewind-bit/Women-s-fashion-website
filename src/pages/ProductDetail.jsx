import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getProductById, getDetailImages, getRelatedProducts } from "../data/products";
import { useShop } from "../context/ShopContext";
import ProductCard from "../components/ProductCard";
import Accordion from "../components/Accordion";
import { HeartIcon, MinusIcon, PlusIcon } from "../components/Icons";
import "./ProductDetail.css";

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = getProductById(id);
  const { addToCart, toggleWishlist, isWished, addRecentlyViewed } = useShop();

  const [color, setColor] = useState(product?.colors[0]);
  const [size, setSize] = useState(product?.sizes[1]);
  const [qty, setQty] = useState(1);

  useEffect(() => {
    if (product) addRecentlyViewed(product);
    window.scrollTo(0, 0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  if (!product) {
    return (
      <div className="not-found">
        <p>상품을 찾을 수 없습니다.</p>
      </div>
    );
  }

  const detailImages = getDetailImages(product);
  const related = getRelatedProducts(product);
  const wished = isWished(product.id);

  return (
    <div className="product-detail-page">
      <div className="container pd-top">
        <div className="pd-gallery">
          <div className="pd-main-image">
            <img src={product.image} alt={product.name} />
          </div>
        </div>

        <div className="pd-info">
          <p className="pd-category">{product.subcategory}</p>
          <h1 className="pd-name">{product.name}</h1>
          <div className="pd-price">
            {product.salePrice ? (
              <>
                <span className="price-original">{product.priceLabel}원</span>
                <span className="price-sale">{product.salePriceLabel}원</span>
                <span className="price-discount">{product.discountRate}%</span>
              </>
            ) : (
              <span className="price-only">{product.priceLabel}원</span>
            )}
          </div>
          <p className="pd-desc">{product.description}</p>

          <div className="pd-option">
            <span className="pd-option-label">색상</span>
            <div className="pd-option-values">
              {product.colors.map((c) => (
                <button
                  key={c}
                  className={`option-btn ${color === c ? "is-active" : ""}`}
                  onClick={() => setColor(c)}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div className="pd-option">
            <span className="pd-option-label">사이즈</span>
            <div className="pd-option-values">
              {product.sizes.map((s) => (
                <button
                  key={s}
                  className={`option-btn ${size === s ? "is-active" : ""}`}
                  onClick={() => setSize(s)}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="pd-option">
            <span className="pd-option-label">수량</span>
            <div className="qty-control">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="수량 감소">
                <MinusIcon />
              </button>
              <span>{qty}</span>
              <button onClick={() => setQty((q) => q + 1)} aria-label="수량 증가">
                <PlusIcon />
              </button>
            </div>
          </div>

          <div className="pd-total">
            <span>총 상품금액</span>
            <strong>{((product.salePrice || product.price) * qty).toLocaleString("ko-KR")}원</strong>
          </div>

          <div className="pd-actions">
            <button className="btn btn-outline" onClick={() => addToCart(product, { color, size, qty })}>
              장바구니
            </button>
            <button
              className="btn btn-primary"
              onClick={() => {
                addToCart(product, { color, size, qty });
                navigate("/cart");
              }}
            >
              구매하기
            </button>
            <button
              className={`wish-icon-btn ${wished ? "is-wished" : ""}`}
              onClick={() => toggleWishlist(product)}
              aria-label="찜하기"
            >
              <HeartIcon filled={wished} />
            </button>
          </div>
        </div>
      </div>

      <div className="container pd-cuts">
        {detailImages.slice(1).map((src, i) => (
          <div className="pd-cut" key={i}>
            <img src={src} alt={`${product.name} 상세 이미지 ${i + 1}`} />
          </div>
        ))}
      </div>

      <div className="container pd-accordion-wrap">
        <Accordion
          items={[
            {
              title: "SIZE GUIDE",
              content: (
                <table className="size-table">
                  <thead>
                    <tr>
                      <th>사이즈</th>
                      <th>어깨</th>
                      <th>가슴</th>
                      <th>소매</th>
                      <th>총장</th>
                      <th>허리</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>S</td>
                      <td>36</td>
                      <td>86</td>
                      <td>57</td>
                      <td>60</td>
                      <td>66</td>
                    </tr>
                    <tr>
                      <td>M</td>
                      <td>37.5</td>
                      <td>90</td>
                      <td>58</td>
                      <td>61</td>
                      <td>70</td>
                    </tr>
                    <tr>
                      <td>L</td>
                      <td>39</td>
                      <td>94</td>
                      <td>59</td>
                      <td>62</td>
                      <td>74</td>
                    </tr>
                  </tbody>
                </table>
              ),
            },
            {
              title: "배송 안내",
              content: (
                <p>
                  주문 후 2~4일 내 출고되며, 출고 후 1~2일 내 수령하실 수 있습니다. 제주 및 도서산간 지역은 추가 1~2일이 소요될 수 있습니다.
                </p>
              ),
            },
            {
              title: "교환·반품 안내",
              content: (
                <p>
                  상품 수령 후 7일 이내 교환 및 반품 신청이 가능합니다. 단, 상품 태그 제거 또는 착용 흔적이 있는 경우 접수가 제한될 수 있습니다.
                </p>
              ),
            },
          ]}
        />
      </div>

      {related.length > 0 && (
        <div className="container pd-related">
          <h2 className="section-title">함께 보면 좋은 상품</h2>
          <div className="product-grid">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
