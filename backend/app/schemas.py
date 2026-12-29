
from pydantic import BaseModel, ConfigDict, Field
from typing import Optional, Any
from datetime import datetime


# Product schemas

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


# Order request schemas

class OrderItemCreate(BaseModel):
    product_id: int
    quantity: int = Field(gt=0)


class OrderCreate(BaseModel):
    customer_name: str = Field(min_length=2, max_length=150)
    phone: str = Field(min_length=10, max_length=15)
    email: str
    delivery_address: str = Field(min_length=10)
    items: list[OrderItemCreate] = Field(min_length=1)


# Order item response

class OrderItemResponse(BaseModel):
    product_id: int
    product_name: str
    price: float
    quantity: int
    line_total: float

    model_config = ConfigDict(from_attributes=True)


# Order response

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
    order_date: Optional[datetime] = None
    items: list[OrderItemResponse]

    model_config = ConfigDict(from_attributes=True)
