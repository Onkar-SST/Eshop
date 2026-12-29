
from sqlalchemy import (
    Column, Integer, String, Float, Text, JSON,
    ForeignKey, DateTime
)
from sqlalchemy.orm import relationship
from datetime import datetime

from app.database import Base


# Product Model
class Product(Base):

    __tablename__ = "products"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    name = Column(String(150), nullable=False)
    category = Column(String(100), nullable=False)
    price = Column(Float, nullable=False)
    stock = Column(Integer, default=0)
    rating = Column(Float, default=0)
    reviews = Column(Integer, default=0)
    description = Column(Text)
    specifications = Column(JSON)
    discount = Column(Float, default=0)
    image = Column(String(500))


# Order Model
class Order(Base):

    __tablename__ = "orders"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    order_number = Column(String(50), unique=True, nullable=False)

    customer_name = Column(String(150), nullable=False)
    phone = Column(String(15), nullable=False)
    email = Column(String(150), nullable=False)
    delivery_address = Column(Text, nullable=False)

    subtotal = Column(Float, nullable=False)
    delivery_charge = Column(Float, default=50.0)
    total_amount = Column(Float, nullable=False)

    status = Column(String(50), default="Placed")
    order_date = Column(DateTime, default=datetime.utcnow)

    items = relationship(
        "OrderItem",
        back_populates="order",
        cascade="all, delete-orphan"
    )


# Order Item Model
class OrderItem(Base):

    __tablename__ = "order_items"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    order_id = Column(Integer, ForeignKey("orders.id"), nullable=False)
    product_id = Column(Integer, ForeignKey("products.id"), nullable=False)

    product_name = Column(String(150), nullable=False)
    price = Column(Float, nullable=False)
    quantity = Column(Integer, nullable=False)
    line_total = Column(Float, nullable=False)

    order = relationship("Order", back_populates="items")
