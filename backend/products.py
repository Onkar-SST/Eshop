# ruff: noqa: B008

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import JSON, Boolean, Column, Float, Integer, String, Text
from sqlalchemy.orm import Session

from database import Base, get_db

router = APIRouter(
    prefix="/api/products",
    tags=["Products"]
)


# =========================
# DATABASE MODEL
# =========================

class Product(Base):
    __tablename__ = "products"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    name = Column(String(150), nullable=False)
    category = Column(String(100), nullable=False)
    price = Column(Float, nullable=False)
    stock = Column(Integer, nullable=True)
    rating = Column(Float, nullable=True)
    reviews = Column(Integer, nullable=True)
    description = Column(Text, nullable=True)
    specifications = Column(JSON, nullable=True)
    discount = Column(Float, nullable=True)
    image = Column(String(500), nullable=True)
    status = Column(Boolean, nullable=False, default=True)


# =========================
# PYDANTIC SCHEMAS
# =========================

from typing import Any

from pydantic import BaseModel, ConfigDict


class ProductCreate(BaseModel):
    name: str
    category: str
    price: float
    stock: int | None = 0
    rating: float | None = 0
    reviews: int | None = 0
    description: str | None = None
    specifications: dict[str, Any] | None = None
    discount: float | None = 0
    image: str | None = None
    status: bool | None = True


class ProductUpdate(BaseModel):
    name: str | None = None
    category: str | None = None
    price: float | None = None
    stock: int | None = None
    rating: float | None = None
    reviews: int | None = None
    description: str | None = None
    specifications: dict[str, Any] | None = None
    discount: float | None = None
    image: str | None = None
    status: bool | None = None


class ProductResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    name: str
    category: str
    price: float
    stock: int | None = None
    rating: float | None = None
    reviews: int | None = None
    description: str | None = None
    specifications: dict[str, Any] | None = None
    discount: float | None = None
    image: str | None = None
    status: bool


# =========================
# GET ALL PRODUCTS
# =========================

@router.get("/", response_model=list[ProductResponse])
def get_products(db: Session = Depends(get_db)):

    products = db.query(Product).all()

    return products


# =========================
# GET PRODUCT BY ID
# =========================

@router.get("/{product_id}", response_model=ProductResponse)
def get_product(product_id: int, db: Session = Depends(get_db)):

    product = db.query(Product).filter(
        Product.id == product_id
    ).first()

    if not product:
        raise HTTPException(
            status_code=404,
            detail="Product not found"
        )

    return product


# =========================
# ADD NEW PRODUCT
# =========================

@router.post(
    "/",
    response_model=ProductResponse,
    status_code=status.HTTP_201_CREATED
)
def create_product(
    product_data: ProductCreate,
    db: Session = Depends(get_db)
):

    new_product = Product(**product_data.model_dump())

    db.add(new_product)
    db.commit()
    db.refresh(new_product)

    return new_product


# =========================
# UPDATE PRODUCT
# =========================

@router.put("/{product_id}", response_model=ProductResponse)
def update_product(
    product_id: int,
    product_data: ProductUpdate,
    db: Session = Depends(get_db)
):

    product = db.query(Product).filter(
        Product.id == product_id
    ).first()

    if not product:
        raise HTTPException(
            status_code=404,
            detail="Product not found"
        )

    update_data = product_data.model_dump(exclude_unset=True)

    for key, value in update_data.items():
        setattr(product, key, value)

    db.commit()
    db.refresh(product)

    return product


# =========================
# DELETE / DEACTIVATE PRODUCT
# =========================

@router.delete("/{product_id}")
def deactivate_product(
    product_id: int,
    db: Session = Depends(get_db)
):

    product = db.query(Product).filter(
        Product.id == product_id
    ).first()

    if not product:
        raise HTTPException(
            status_code=404,
            detail="Product not found"
        )

    product.status = False

    db.commit()

    return {
        "message": "Product deactivated successfully",
        "product_id": product_id
    }
