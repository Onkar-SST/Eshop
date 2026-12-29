
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from sqlalchemy import or_

from app.database import get_db
from app.models import Product
from app.schemas import ProductCreate, ProductResponse

router = APIRouter(
    prefix="/api",
    tags=["Products"]
)


# Get products with search, category filter and sorting
@router.get("/products", response_model=list[ProductResponse])
def get_products(
    search: str = None,
    category: str = None,
    sort: str = None,
    db: Session = Depends(get_db)
):
    query = db.query(Product)

    # Search by product name or category
    if search and search.strip():
        search_text = f"%{search.strip()}%"

        query = query.filter(
            or_(
                Product.name.ilike(search_text),
                Product.category.ilike(search_text)
            )
        )

    # Filter by category
    if category and category.lower() != "all":
        query = query.filter(
            Product.category.ilike(category.strip())
        )

    # Sort by price
    if sort == "price_low":
        query = query.order_by(Product.price.asc())

    elif sort == "price_high":
        query = query.order_by(Product.price.desc())

    return query.all()


# Get one product by ID
@router.get("/products/{product_id}", response_model=ProductResponse)
def get_product(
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

    return product


# Add a new product
@router.post(
    "/products",
    response_model=ProductResponse,
    status_code=201
)
def create_product(
    product_data: ProductCreate,
    db: Session = Depends(get_db)
):
    product = Product(**product_data.model_dump())

    db.add(product)
    db.commit()
    db.refresh(product)

    return product


# Get all categories
@router.get("/categories")
def get_categories(db: Session = Depends(get_db)):
    categories = (
        db.query(Product.category)
        .distinct()
        .order_by(Product.category)
        .all()
    )

    return [category[0] for category in categories]
