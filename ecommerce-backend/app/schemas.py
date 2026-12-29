
from pydantic import BaseModel, ConfigDict
from typing import Optional, Any


class ProductBase(BaseModel):
    name: str
    category: str
    price: float
    stock: int = 0
    rating: float = 0
    reviews: int = 0
    description: Optional[str] = None
    specifications: Optional[dict[str, Any]] = None
    discount: float = 0
    image: Optional[str] = None


class ProductCreate(ProductBase):
    pass


class ProductResponse(ProductBase):
    id: int

    model_config = ConfigDict(from_attributes=True)


# Order Item Request
class OrderItemCreate(BaseModel):
    product_id: int
    quantity: int


# Order Request
class OrderCreate(BaseModel):
    customer_name: str
    phone: str
    email: str
    delivery_address: str
    items: list[OrderItemCreate]


# Order Item Response
class OrderItemResponse(BaseModel):
    product_id: int
    product_name: str
    price: float
    quantity: int
    line_total: float

    model_config = ConfigDict(from_attributes=True)


# Order Response
class OrderResponse(BaseModel):
    id: int
    order_number: str
    customer_name: str
    phone: str
    email: str
    delivery_address: str
    subtotal: float
    delivery_charge: float
    total_amount: float
    status: str
    order_date: Any
    items: list[OrderItemResponse]

    model_config = ConfigDict(from_attributes=True)
